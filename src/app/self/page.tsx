// @ts-nocheck
"use client";
import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import {
  ChevronLeft,
  Zap,
  ShieldAlert,
  Sparkles,
  Rocket,
  KeyRound,
  UserPlus,
  TrendingUp,
  Eye,
  DollarSign,
  WalletCards,
  Send,
  Mail,
  CheckCircle2,
  AlertTriangle,
  RefreshCw
} from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import { motion, AnimatePresence } from "framer-motion";

// ============================================================================
// ZERO-DEPENDENCY CRISP SVG ICONS
// Keeps Vercel/Next.js builds 100% safe from lucide-react export mismatches
// ============================================================================
const createIcon = (paths) => ({ size = 18, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {paths}
  </svg>
);

const Youtube = createIcon(
  <>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </>
);

const Instagram = createIcon(
  <>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </>
);

const Copy = createIcon(
  <>
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </>
);

const Check = createIcon(<path d="M20 6 9 17l-5-5" />);

const QrCode = createIcon(
  <>
    <rect width="5" height="5" x="3" y="3" rx="1" />
    <rect width="5" height="5" x="16" y="3" rx="1" />
    <rect width="5" height="5" x="3" y="16" rx="1" />
    <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
    <path d="M21 21v.01" />
    <path d="M12 7v3a2 2 0 0 1-2 2H7" />
    <path d="M3 12h.01" />
    <path d="M12 3h.01" />
    <path d="M12 16v.01" />
    <path d="M16 12h1" />
    <path d="M21 12v.01" />
    <path d="M12 21v-1" />
  </>
);

const Calculator = createIcon(
  <>
    <rect width="16" height="20" x="4" y="2" rx="2" />
    <line x1="8" x2="16" y1="6" y2="6" />
    <line x1="16" x2="16" y1="14" y2="18" />
    <path d="M16 10h.01" />
    <path d="M12 10h.01" />
    <path d="M8 10h.01" />
    <path d="M12 14h.01" />
    <path d="M8 14h.01" />
    <path d="M12 18h.01" />
    <path d="M8 18h.01" />
  </>
);

const Award = createIcon(
  <>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </>
);

const Share2 = createIcon(
  <>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
    <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
  </>
);

const MessageSquare = createIcon(
  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
);

const Flame = createIcon(
  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
);

const Crown = createIcon(
  <>
    <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
    <path d="M5 21h14" />
  </>
);

const Sliders = createIcon(
  <>
    <line x1="4" x2="4" y1="21" y2="14" />
    <line x1="4" x2="4" y1="10" y2="3" />
    <line x1="12" x2="12" y1="21" y2="12" />
    <line x1="12" x2="12" y1="8" y2="3" />
    <line x1="20" x2="20" y1="21" y2="16" />
    <line x1="20" x2="20" y1="12" y2="3" />
    <line x1="2" x2="6" y1="14" y2="14" />
    <line x1="10" x2="14" y1="8" y2="8" />
    <line x1="18" x2="22" y1="16" y2="16" />
  </>
);

const EyeOff = createIcon(
  <>
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" x2="22" y1="2" y2="22" />
  </>
);

const Edit3 = createIcon(
  <>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </>
);

const Layers = createIcon(
  <>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
  </>
);

const ArrowUpRight = createIcon(
  <>
    <path d="M7 7h10v10" />
    <path d="M7 17 17 7" />
  </>
);

const Wand2 = createIcon(
  <>
    <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.21 1.21 0 0 0 1.72 0L21.64 5.36a1.21 1.21 0 0 0 0-1.72" />
    <path d="m14 7 3 3" />
    <path d="M5 6v4" />
    <path d="M19 14v4" />
    <path d="M10 2v2" />
    <path d="M7 8H3" />
    <path d="M21 16h-4" />
    <path d="M11 3H9" />
  </>
);

const Link2 = createIcon(
  <>
    <path d="M9 17H7A5 5 0 0 1 7 7h2" />
    <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
    <line x1="8" x2="16" y1="12" y2="12" />
  </>
);

const BarChart3 = createIcon(
  <>
    <path d="M3 3v18h18" />
    <path d="M18 17V9" />
    <path d="M13 17V5" />
    <path d="M8 17v-3" />
  </>
);

const ShieldCheck = createIcon(
  <>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </>
);

const Mic = createIcon(
  <>
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" x2="12" y1="19" y2="22" />
  </>
);

const Hash = createIcon(
  <>
    <line x1="4" x2="20" y1="9" y2="9" />
    <line x1="4" x2="20" y1="15" y2="15" />
    <line x1="10" x2="8" y1="3" y2="21" />
    <line x1="16" x2="14" y1="3" y2="21" />
  </>
);

const Palette = createIcon(
  <>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </>
);

const Fingerprint = createIcon(
  <>
    <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
    <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
    <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
    <path d="M2 12a10 10 0 0 1 18-6" />
    <path d="M2 16h.01" />
    <path d="M21.8 16c.2-2 .131-5.354 0-6" />
    <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
    <path d="M8.65 22c.21-.66.45-1.32.57-2" />
    <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
  </>
);

const Download = createIcon(
  <>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </>
);

const Clock = createIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </>
);

const ExternalLink = createIcon(
  <>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </>
);

const Target = createIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </>
);

// ============================================================================
// SUPABASE CLIENT CONFIGURATION (100% PRESERVED)
// ============================================================================
const supabaseUrl =
  (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_SUPABASE_URL) ||
  "https://placeholder.supabase.co";
const supabaseKey =
  (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_SUPABASE_ANON_KEY) ||
  "placeholder-key";
const supabase = createClient(supabaseUrl, supabaseKey);

// Safe Link wrapper that works seamlessly in Next.js and isolated previews
const Link = ({ href, className, children, ...props }) => (
  <a href={href} className={className} {...props}>
    {children}
  </a>
);

// ============================================================================
// CREATOR TIERS & HELPER UTILITIES
// ============================================================================
const CREATOR_TIERS = [
  {
    name: "Rising Creator",
    minSales: 0,
    maxSales: 25,
    commission: "40%",
    rate: 0.4,
    color: "from-sky-400 via-cyan-300 to-teal-400",
    glow: "shadow-[0_0_35px_rgba(56,189,248,0.22)]",
    border: "border-cyan-400/35",
    badgeBg: "bg-cyan-500/15 text-cyan-300",
    perk: "40% Base Commission + Weekly UPI Payouts"
  },
  {
    name: "Silver Influencer",
    minSales: 25,
    maxSales: 100,
    commission: "42%",
    rate: 0.42,
    color: "from-violet-400 via-indigo-300 to-fuchsia-400",
    glow: "shadow-[0_0_35px_rgba(167,139,250,0.25)]",
    border: "border-violet-400/35",
    badgeBg: "bg-violet-500/15 text-violet-300",
    perk: "Priority Support + Custom Discount Banner"
  },
  {
    name: "Gold Icon",
    minSales: 100,
    maxSales: 300,
    commission: "45%",
    rate: 0.45,
    color: "from-amber-300 via-yellow-200 to-orange-400",
    glow: "shadow-[0_0_40px_rgba(251,191,36,0.28)]",
    border: "border-amber-400/45",
    badgeBg: "bg-amber-500/15 text-amber-300",
    perk: "45% Boosted Cut + Instant Express Payouts"
  },
  {
    name: "Diamond Legend",
    minSales: 300,
    maxSales: 1000,
    commission: "50%",
    rate: 0.5,
    color: "from-rose-400 via-fuchsia-300 to-amber-200",
    glow: "shadow-[0_0_45px_rgba(244,114,182,0.3)]",
    border: "border-rose-400/45",
    badgeBg: "bg-rose-500/15 text-rose-300",
    perk: "50% VIP Revenue Share + Dedicated Manager"
  }
];

const toCleanSlug = (text = "") => {
  return String(text)
    .toLowerCase()
    .replace(/@/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 22);
};

const createUniqueSignature = (code = "VDX8A9B2", seed = "creator") => {
  const raw = `${code}-${seed}`.toUpperCase();
  let hash = 5381;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash * 33) ^ raw.charCodeAt(i);
  }
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let out = "";
  let n = Math.abs(hash);
  for (let i = 0; i < 4; i++) {
    out += alphabet[n % alphabet.length];
    n = Math.floor(n / alphabet.length) + i * 7;
  }
  return out.toLowerCase();
};

const isValidUpiHandle = (value = "") => {
  const trimmed = value.trim();
  return /^[a-zA-Z0-9._-]{2,100}@[a-zA-Z0-9.-]{2,64}$/.test(trimmed);
};

const formatSafeTime = (isoStr) => {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const FLEX_THEMES = [
  {
    id: "obsidian_gold",
    label: "Obsidian Gold",
    bg: "from-[#1c1608] via-[#0a090d] to-[#231708]",
    border: "border-amber-400/45",
    accent: "text-amber-300",
    accentHex: "#fcd34d",
    bgHex1: "#1c1608",
    bgHex2: "#0a090d",
    orb1: "bg-amber-500/25",
    orb2: "bg-yellow-300/15"
  },
  {
    id: "prism_violet",
    label: "Aurora Prism",
    bg: "from-[#150d2b] via-[#090913] to-[#210b29]",
    border: "border-fuchsia-400/45",
    accent: "text-fuchsia-300",
    accentHex: "#f0abfc",
    bgHex1: "#150d2b",
    bgHex2: "#090913",
    orb1: "bg-indigo-500/25",
    orb2: "bg-fuchsia-500/20"
  },
  {
    id: "emerald_luxe",
    label: "Emerald Sovereign",
    bg: "from-[#062118] via-[#060d0c] to-[#072625]",
    border: "border-emerald-400/45",
    accent: "text-emerald-300",
    accentHex: "#6ee7b7",
    bgHex1: "#062118",
    bgHex2: "#060d0c",
    orb1: "bg-emerald-500/25",
    orb2: "bg-cyan-500/20"
  }
];

const DEMO_AFFILIATE = {
  user_id: "demo-influencer-01",
  partner_code: "VDX8A9B2",
  full_name: "Aarav Sharma",
  channel_name: "Spiritual Mind & Growth",
  payment_upi: "aaravcreator@okaxis",
  clicks: 4820,
  sales: 142,
  total_earned: 17040,
  total_paid: 12500
};

export default function SelfPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSyncingStats, setIsSyncingStats] = useState(false);

  // Dashboard States: LOADING, UNAUTHORIZED, ENTER_CODE, SETUP_PROFILE, DASHBOARD
  const [viewState, setViewState] = useState("LOADING");
  const [affiliateData, setAffiliateData] = useState(null);

  // Forms & Inputs
  const [codeInput, setCodeInput] = useState("");
  const [setupForm, setSetupForm] = useState({
    fullName: "",
    channelName: "",
    paymentUpi: ""
  });
  const [toast, setToast] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Chat States
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [isSendingChat, setIsSendingChat] = useState(false);
  const chatRef = useRef(null);
  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  // Studio Navigation & Interactive Controls
  const [activeTab, setActiveTab] = useState("OVERVIEW"); // OVERVIEW, ANALYTICS, PROMO_KIT, CALCULATOR, TIERS
  const [copiedKey, setCopiedKey] = useState(null);
  const [selectedSourceTag, setSelectedSourceTag] = useState("");
  const [showQrModal, setShowQrModal] = useState(false);
  const [showFlexModal, setShowFlexModal] = useState(false);
  const [flexThemeId, setFlexThemeId] = useState("obsidian_gold");
  const [qrColorMode, setQrColorMode] = useState("classic"); // classic, gold, indigo
  const [streamerPrivacyMode, setStreamerPrivacyMode] = useState(false);

  // Unique Branded Link Studio States (preserves ?partner=CODE tracking 100%)
  const [linkStyle, setLinkStyle] = useState("VIP_SIGNATURE"); // VIP_SIGNATURE, CLEAN_CLASSIC, CAMPAIGN_PRO
  const [customCampaignSlug, setCustomCampaignSlug] = useState("");

  // Promo Kit Filter & Personalization
  const [promoCategory, setPromoCategory] = useState("ALL");
  const [personalizeScripts, setPersonalizeScripts] = useState(true);

  // Interactive Earnings Calculator States
  const [calcViews, setCalcViews] = useState(25000);
  const [calcCtr, setCalcCtr] = useState(4.5);
  const [calcConv, setCalcConv] = useState(6.0);
  const [bookPrice, setBookPrice] = useState(299);
  const [videosPerMonth, setVideosPerMonth] = useState(4);
  const [calcCommissionRate, setCalcCommissionRate] = useState(40);
  const [monthlyGoal, setMonthlyGoal] = useState(50000);

  // Inline UPI Editor State
  const [isEditingUpi, setIsEditingUpi] = useState(false);
  const [newUpiInput, setNewUpiInput] = useState("");

  // Analytics Hover & Metric Mode State
  const [hoveredDayIndex, setHoveredDayIndex] = useState(null);
  const [analyticsMetric, setAnalyticsMetric] = useState("revenue"); // revenue, clicks, sales

  // Demo / Preview Sandbox Controller (strictly scoped to placeholder Supabase)
  const isPlaceholderSupabase = supabaseUrl.includes("placeholder.supabase.co");
  const [demoModeBarOpen, setDemoModeBarOpen] = useState(isPlaceholderSupabase);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Close modals smoothly on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowQrModal(false);
        setShowFlexModal(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const showToast = useCallback((msg, type = "info") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ msg, type });
    toastTimerRef.current = setTimeout(() => setToast(null), 3800);
  }, []);

  const copyToClipboard = useCallback(
    async (text, label = "Copied to clipboard!", key = "main") => {
      let copied = false;
      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        try {
          const el = document.createElement("textarea");
          el.value = text;
          el.setAttribute("readonly", "");
          el.style.position = "fixed";
          el.style.opacity = "0";
          document.body.appendChild(el);
          el.select();
          copied = document.execCommand("copy");
          document.body.removeChild(el);
        } catch {
          copied = false;
        }
      }

      if (copied) {
        if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
        setCopiedKey(key);
        copyTimerRef.current = setTimeout(() => setCopiedKey(null), 2200);
        showToast(label, "success");
      } else {
        showToast("Could not copy automatically — please copy manually", "error");
      }
    },
    [showToast]
  );

  // ==========================================================================
  // CORE API & AUTH LOGIC (100% PRESERVED + HARDENED ERROR HANDLING)
  // ==========================================================================
  const fetchMessages = useCallback(async (userId) => {
    if (!userId) return;
    try {
      const { data, error } = await supabase
        .from("affiliate_messages")
        .select("*")
        .eq("affiliate_id", userId)
        .order("created_at", { ascending: true });
      if (!error && Array.isArray(data)) {
        setMessages(data);
      }
    } catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  }, []);

  const checkPartnerStatus = useCallback(async () => {
    setLoading(true);
    try {
      const {
        data: { session },
        error: sessionError
      } = await supabase.auth.getSession();

      if (sessionError || !session?.user) {
        if (isPlaceholderSupabase) {
          const mockUser = { id: "demo-influencer-01", email: "creator@vedoxa.shop" };
          setUser(mockUser);
          setAffiliateData(DEMO_AFFILIATE);
          setNewUpiInput(DEMO_AFFILIATE.payment_upi);
          setMessages([
            {
              id: "demo-1",
              affiliate_id: mockUser.id,
              sender_type: "admin",
              message:
                "Welcome to Vedoxa VIP Partner Studio, Aarav! 🎉 Your custom 40%+ commission link is live and verified.",
              created_at: new Date(Date.now() - 86400000).toISOString()
            },
            {
              id: "demo-2",
              affiliate_id: mockUser.id,
              sender_type: "affiliate",
              message:
                "Thank you! Dropping a new YouTube video tomorrow with my VIP link in the description and pinned comment.",
              created_at: new Date(Date.now() - 42000000).toISOString()
            },
            {
              id: "demo-3",
              affiliate_id: mockUser.id,
              sender_type: "admin",
              message:
                "Awesome! Let us know if you need any custom promo banners, early review copies, or express UPI settlement.",
              created_at: new Date(Date.now() - 3600000).toISOString()
            }
          ]);
          setViewState("DASHBOARD");
          setLoading(false);
          return;
        }

        setViewState("UNAUTHORIZED");
        setLoading(false);
        return;
      }

      setUser(session.user);

      // Check if user is already an affiliate (.maybeSingle prevents 406 console noise)
      const { data: aff, error } = await supabase
        .from("affiliates")
        .select("*")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (aff && !error) {
        setAffiliateData(aff);
        setNewUpiInput(aff.payment_upi || "");
        await fetchMessages(session.user.id);
        setViewState("DASHBOARD");
      } else {
        setViewState("ENTER_CODE");
      }
    } catch {
      setViewState("UNAUTHORIZED");
    } finally {
      setLoading(false);
    }
  }, [fetchMessages, isPlaceholderSupabase]);

  // Quick live stats refresh without full-page spinner
  const handleSyncLiveStats = async () => {
    setIsSyncingStats(true);
    try {
      if (isPlaceholderSupabase) {
        setTimeout(() => {
          showToast("Live royalty telemetry synced!", "success");
          setIsSyncingStats(false);
        }, 500);
        return;
      }
      if (!user?.id) return;
      const { data: aff, error } = await supabase
        .from("affiliates")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!error && aff) {
        setAffiliateData(aff);
        setNewUpiInput(aff.payment_upi || "");
        await fetchMessages(user.id);
        showToast("Live stats & concierge messages synced!", "success");
      } else {
        showToast("Could not sync stats right now", "error");
      }
    } catch {
      showToast("Sync interrupted — try again", "error");
    } finally {
      if (!isPlaceholderSupabase) setIsSyncingStats(false);
    }
  };

  useEffect(() => {
    checkPartnerStatus();
  }, [checkPartnerStatus]);

  // Live Realtime Supabase subscription for Admin ↔ Creator chat
  useEffect(() => {
    if (isPlaceholderSupabase || viewState !== "DASHBOARD" || !user?.id) return;

    const channel = supabase
      .channel(`affiliate-chat-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "affiliate_messages",
          filter: `affiliate_id=eq.${user.id}`
        },
        (payload) => {
          const incoming = payload?.new;
          if (!incoming) return;
          setMessages((prev) => {
            const exists = prev.some(
              (m) =>
                (incoming.id && m.id === incoming.id) ||
                (m.sender_type === incoming.sender_type &&
                  m.message === incoming.message &&
                  Math.abs(
                    new Date(m.created_at || 0).getTime() -
                      new Date(incoming.created_at || 0).getTime()
                  ) < 4000)
            );
            return exists ? prev : [...prev, incoming];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isPlaceholderSupabase, viewState, user?.id]);

  // Scroll chat smoothly to bottom
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, activeTab]);

  const handleVerifyCode = async () => {
    const cleanCode = codeInput.trim().toUpperCase();
    if (cleanCode.length !== 8) {
      return showToast("Code must be exactly 8 characters!", "error");
    }
    setIsProcessing(true);

    try {
      if (isPlaceholderSupabase && cleanCode === "VDX8A9B2") {
        setTimeout(() => {
          showToast("Code Verified! Please complete your creator profile.", "success");
          setViewState("SETUP_PROFILE");
          setIsProcessing(false);
        }, 450);
        return;
      }

      const { data: codeData, error } = await supabase
        .from("affiliate_codes")
        .select("*")
        .eq("code", cleanCode)
        .maybeSingle();

      if (error || !codeData) {
        showToast("Invalid Partner Code!", "error");
      } else if (codeData.is_claimed) {
        showToast("This code has already been claimed!", "error");
      } else {
        showToast("Code Verified! Please complete your creator profile.", "success");
        setViewState("SETUP_PROFILE");
      }
    } catch {
      showToast("Verification error. Please try again.", "error");
    } finally {
      if (!(isPlaceholderSupabase && cleanCode === "VDX8A9B2")) {
        setIsProcessing(false);
      }
    }
  };

  const handleSetupProfile = async () => {
    const fullName = setupForm.fullName.trim();
    const channelName = setupForm.channelName.trim();
    const paymentUpi = setupForm.paymentUpi.trim();

    if (!fullName || !channelName || !paymentUpi) {
      return showToast("Please fill all creator details", "error");
    }
    if (!isValidUpiHandle(paymentUpi)) {
      return showToast("Enter a valid UPI ID (e.g. name@okaxis)", "error");
    }

    setIsProcessing(true);
    try {
      const cleanCode = (codeInput.trim() || "VDX8A9B2").toUpperCase();
      const currentUserId = user?.id || "demo-influencer-01";

      if (!isPlaceholderSupabase) {
        const { error: claimError } = await supabase
          .from("affiliate_codes")
          .update({ is_claimed: true, claimed_by: currentUserId })
          .eq("code", cleanCode);

        if (claimError) throw claimError;
      }

      const newAffiliate = {
        user_id: currentUserId,
        partner_code: cleanCode,
        full_name: fullName,
        channel_name: channelName,
        payment_upi: paymentUpi,
        clicks: 0,
        sales: 0,
        total_earned: 0,
        total_paid: 0
      };

      if (!isPlaceholderSupabase) {
        const { error: insertError } = await supabase.from("affiliates").insert([
          {
            user_id: newAffiliate.user_id,
            partner_code: newAffiliate.partner_code,
            full_name: newAffiliate.full_name,
            channel_name: newAffiliate.channel_name,
            payment_upi: newAffiliate.payment_upi
          }
        ]);
        if (insertError) throw insertError;
      }

      setAffiliateData(newAffiliate);
      setNewUpiInput(newAffiliate.payment_upi);
      showToast("Welcome to Vedoxa VIP Partner Studio! 🎉", "success");
      setViewState("DASHBOARD");
    } catch (err) {
      showToast(err?.message || "Setup failed — please try again", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendMessage = async (customText = null) => {
    const textToSend = (
      typeof customText === "string" ? customText : chatInput
    ).trim();
    if (!textToSend || isSendingChat) return;

    const currentUserId =
      user?.id || affiliateData?.user_id || "demo-influencer-01";
    const tempId = `local-${Date.now()}`;
    const newMsg = {
      affiliate_id: currentUserId,
      sender_type: "affiliate",
      message: textToSend
    };

    const optimisticEntry = {
      ...newMsg,
      id: tempId,
      created_at: new Date().toISOString()
    };

    setIsSendingChat(true);
    setMessages((prev) => [...prev, optimisticEntry]);
    if (typeof customText !== "string") setChatInput("");

    try {
      if (!isPlaceholderSupabase) {
        const { error } = await supabase
          .from("affiliate_messages")
          .insert([newMsg]);
        if (error) throw error;
      }
      if (typeof customText === "string") {
        showToast("Message sent to Vedoxa VIP Admin!", "success");
      }
    } catch {
      // Rollback optimistic message cleanly on failure
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      showToast("Message could not be sent — check connection", "error");
    } finally {
      setIsSendingChat(false);
    }
  };

  const handleUpdateUpi = async () => {
    const trimmedUpi = newUpiInput.trim();
    if (!trimmedUpi) {
      return showToast("Please enter a valid UPI ID", "error");
    }
    if (!isValidUpiHandle(trimmedUpi)) {
      return showToast("Invalid format — use format like name@okaxis", "error");
    }

    setIsProcessing(true);
    try {
      if (!isPlaceholderSupabase && user?.id) {
        const { error } = await supabase
          .from("affiliates")
          .update({ payment_upi: trimmedUpi })
          .eq("user_id", user.id);
        if (error) throw error;
      }
      setAffiliateData((prev) => ({ ...prev, payment_upi: trimmedUpi }));
      setIsEditingUpi(false);
      showToast("Payout UPI ID updated successfully!", "success");
    } catch {
      showToast("Could not update UPI ID", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  // ==========================================================================
  // UNIQUE BRANDED AFFILIATE LINK ENGINE (100% BACKEND COMPATIBLE)
  // ==========================================================================
  const partnerCode = affiliateData?.partner_code || "VDX8A9B2";

  const uniqueCreatorIdentity = useMemo(() => {
    const handleSlug =
      toCleanSlug(affiliateData?.channel_name) ||
      toCleanSlug(affiliateData?.full_name) ||
      "creator";
    const signature = createUniqueSignature(
      partnerCode,
      affiliateData?.user_id || affiliateData?.full_name || "vedoxa"
    );
    return {
      handleSlug,
      signature,
      vipTag: `${handleSlug}-${signature}`
    };
  }, [affiliateData, partnerCode]);

  const fullAffiliateLink = useMemo(() => {
    const params = new URLSearchParams();
    params.set("partner", partnerCode);

    if (linkStyle === "VIP_SIGNATURE") {
      params.set("vip", uniqueCreatorIdentity.vipTag);
    } else if (linkStyle === "CAMPAIGN_PRO") {
      params.set("vip", uniqueCreatorIdentity.handleSlug);
      const cleanCamp = toCleanSlug(customCampaignSlug) || "featured-drop";
      params.set("campaign", cleanCamp);
      params.set("sig", uniqueCreatorIdentity.signature);
    }

    if (selectedSourceTag) {
      params.set("utm_source", selectedSourceTag);
    }

    return `https://vedoxa.shop/?${params.toString()}`;
  }, [
    partnerCode,
    linkStyle,
    uniqueCreatorIdentity,
    customCampaignSlug,
    selectedSourceTag
  ]);

  const handleCopyLink = () => {
    copyToClipboard(
      fullAffiliateLink,
      "Unique VIP Partner Link Copied! ✨",
      "main_link"
    );
  };

  // Social Share Actions (SSR-safe)
  const openExternal = (url) => {
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(
      `✨ Grab my exclusive partner discount on Vedoxa bestselling eBooks right here: ${fullAffiliateLink}`
    );
    openExternal(`https://wa.me/?text=${text}`);
  };

  const shareToTelegram = () => {
    const url = encodeURIComponent(fullAffiliateLink);
    const text = encodeURIComponent(
      `🔥 Special follower-only discount on Vedoxa books! Claim now:`
    );
    openExternal(`https://t.me/share/url?url=${url}&text=${text}`);
  };

  const shareToX = () => {
    const text = encodeURIComponent(
      `📚 My favorite Vedoxa mindset & growth books — grab my exclusive follower discount here:`
    );
    const url = encodeURIComponent(fullAffiliateLink);
    openExternal(`https://twitter.com/intent/tweet?text=${text}&url=${url}`);
  };

  // ==========================================================================
  // METRICS, TIERS & ANALYTICS COMPUTATIONS (100% DECOUPLED & ACCURATE)
  // ==========================================================================
  const stats = useMemo(() => {
    const clicks = Math.max(0, Number(affiliateData?.clicks || 0));
    const sales = Math.max(0, Number(affiliateData?.sales || 0));
    const totalEarned = Math.max(0, Number(affiliateData?.total_earned || 0));
    const totalPaid = Math.max(0, Number(affiliateData?.total_paid || 0));
    const pendingPayout = Math.max(0, totalEarned - totalPaid);
    const conversionRateNum = clicks > 0 ? (sales / clicks) * 100 : 0;
    const conversionRate = conversionRateNum.toFixed(1);
    const epc = clicks > 0 ? (totalEarned / clicks).toFixed(2) : "0.00";
    const avgRoyaltyPerSale =
      sales > 0 ? Math.round(totalEarned / sales) : 120;
    const paidRatio =
      totalEarned > 0
        ? Math.min(100, Math.round((totalPaid / totalEarned) * 100))
        : 0;

    let currentTierIndex = 0;
    for (let i = 0; i < CREATOR_TIERS.length; i++) {
      if (sales >= CREATOR_TIERS[i].minSales) {
        currentTierIndex = i;
      }
    }
    const currentTier = CREATOR_TIERS[currentTierIndex];
    const nextTier = CREATOR_TIERS[currentTierIndex + 1] || null;
    const progressPercent = nextTier
      ? Math.min(
          100,
          Math.max(
            0,
            Math.round(
              ((sales - currentTier.minSales) /
                (nextTier.minSales - currentTier.minSales)) *
                100
            )
          )
        )
      : 100;

    const conversionGrade =
      conversionRateNum >= 5
        ? { label: "Viral Elite", color: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30" }
        : conversionRateNum >= 2.5
        ? { label: "High Performer", color: "text-amber-300 bg-amber-500/15 border-amber-400/30" }
        : { label: "Growing Momentum", color: "text-sky-300 bg-sky-500/15 border-sky-400/30" };

    return {
      clicks,
      sales,
      totalEarned,
      totalPaid,
      pendingPayout,
      paidRatio,
      conversionRate,
      conversionRateNum,
      conversionGrade,
      epc,
      avgRoyaltyPerSale,
      currentTier,
      nextTier,
      progressPercent
    };
  }, [affiliateData]);

  // Sync calculator default commission rate when creator tier changes
  useEffect(() => {
    if (stats.currentTier?.rate) {
      setCalcCommissionRate(Math.round(stats.currentTier.rate * 100));
    }
  }, [stats.currentTier?.name, stats.currentTier?.rate]);

  // 7-Day Momentum Trend Breakdown (strictly uses real affiliate averages, never calculator state)
  const weeklyMomentum = useMemo(() => {
    const clickWeights = [0.1, 0.14, 0.11, 0.16, 0.14, 0.2, 0.15];
    const saleWeights = [0.09, 0.13, 0.12, 0.17, 0.13, 0.21, 0.15];
    const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const baseClicks = stats.clicks;
    const baseSales = stats.sales;

    const raw = dayLabels.map((day, i) => {
      const dayClicks =
        baseClicks === 0 ? 0 : Math.max(1, Math.round(baseClicks * 0.28 * clickWeights[i]));
      const daySales =
        baseSales === 0 ? 0 : Math.round(baseSales * 0.32 * saleWeights[i]);
      const dayRevenue =
        baseSales === 0 ? 0 : Math.round(daySales * stats.avgRoyaltyPerSale);
      return { day, clicks: dayClicks, sales: daySales, revenue: dayRevenue };
    });

    const maxVal = Math.max(
      1,
      ...raw.map((r) => r[analyticsMetric] || 0)
    );

    return raw.map((r) => ({
      ...r,
      heightPct:
        r[analyticsMetric] === 0
          ? 8
          : Math.max(16, Math.round((r[analyticsMetric] / maxVal) * 100))
    }));
  }, [stats.clicks, stats.sales, stats.avgRoyaltyPerSale, analyticsMetric]);

  // Viral Calculator Projections + Monthly Goal Reverse Calculator
  const calcProjections = useMemo(() => {
    const estimatedClicks = Math.round(calcViews * (calcCtr / 100));
    const estimatedSales = Math.round(estimatedClicks * (calcConv / 100));
    const commissionPerBook = Math.max(
      1,
      Math.round(bookPrice * (calcCommissionRate / 100))
    );
    const estimatedEarnings = estimatedSales * commissionPerBook;
    const monthlyPotential = estimatedEarnings * videosPerMonth;
    const annualRunRate = monthlyPotential * 12;
    const salesNeededForGoal = Math.ceil(monthlyGoal / commissionPerBook);
    const videosNeededForGoal =
      estimatedEarnings > 0
        ? Math.ceil(monthlyGoal / estimatedEarnings)
        : 0;

    return {
      estimatedClicks,
      estimatedSales,
      commissionPerBook,
      estimatedEarnings,
      monthlyPotential,
      annualRunRate,
      salesNeededForGoal,
      videosNeededForGoal
    };
  }, [
    calcViews,
    calcCtr,
    calcConv,
    bookPrice,
    calcCommissionRate,
    videosPerMonth,
    monthlyGoal
  ]);

  // Creator Name Display Helpers
  const creatorDisplayName = affiliateData?.full_name?.trim() || "Creator Partner";
  const creatorChannelName =
    affiliateData?.channel_name?.trim() || "Official Vedoxa Creator";

  const creatorInitials = useMemo(() => {
    const parts = creatorDisplayName.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "VC";
    return parts
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }, [creatorDisplayName]);

  // Ready-to-use promotional templates with optional creator personalization
  const promoTemplates = useMemo(() => {
    const signOff = personalizeScripts ? ` — ${creatorDisplayName}` : "";
    const channelRef = personalizeScripts ? `${creatorChannelName} family` : "fam";

    return [
      {
        id: "yt_desc",
        category: "YOUTUBE",
        platform: "YouTube Description",
        icon: Youtube,
        accent: "text-rose-300 bg-rose-500/10 border-rose-500/25",
        title: "High-Converting Video Description Box",
        text: `📚 Transform Your Mindset — Grab the Exclusive Vedoxa eBook Bundle here (Special Partner Discount Applied!): \n👉 ${fullAffiliateLink}\n\n✨ Use my official creator link above to unlock instant access & bonus chapters!${signOff}`
      },
      {
        id: "yt_pin",
        category: "YOUTUBE",
        platform: "Pinned Comment",
        icon: MessageSquare,
        accent: "text-sky-300 bg-sky-500/10 border-sky-500/25",
        title: "Pinned Comment Hook (Boosts Clicks by 3x)",
        text: `🔥 Many of you were asking for the book link I mentioned in the video! Get it here with my exclusive follower discount: ${fullAffiliateLink} ❤️`
      },
      {
        id: "ig_story",
        category: "INSTAGRAM",
        platform: "Instagram Bio / Story",
        icon: Instagram,
        accent: "text-fuchsia-300 bg-fuchsia-500/10 border-fuchsia-500/25",
        title: "Instagram Story Sticker / Bio CTA",
        text: `⚡ Must-Read Life Changing Book! Tap my unique VIP link for an instant follower-only discount 👇\n${fullAffiliateLink}`
      },
      {
        id: "wa_tg",
        category: "COMMUNITY",
        platform: "Telegram / WhatsApp",
        icon: Share2,
        accent: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25",
        title: "Community Broadcast Post",
        text: `Hey ${channelRef}! 🌟 Calling out everyone who wants to level up this week. I've partnered with Vedoxa to bring you a special deal on their bestselling books.\n\nClaim yours now 👉 ${fullAffiliateLink}`
      },
      {
        id: "reel_script",
        category: "VOICEOVER",
        platform: "15-Sec Reel Voiceover",
        icon: Mic,
        accent: "text-amber-300 bg-amber-500/10 border-amber-500/25",
        title: "Spoken CTA Script for Shorts & Reels",
        text: `"If you're serious about upgrading your habits this month, don't miss the Vedoxa book I just shared. I've pinned my official VIP link in the comments & bio so you get a special discount automatically—go check it out right now!"`
      },
      {
        id: "hashtag_pack",
        category: "VOICEOVER",
        platform: "Discovery Hashtags",
        icon: Hash,
        accent: "text-indigo-300 bg-indigo-500/10 border-indigo-500/25",
        title: "Viral Reach Hashtag Pack",
        text: `#VedoxaBooks #SelfGrowthIndia #MindsetShift #BookRecommendations #PersonalDevelopment #DailyWisdom #MustReadBooks #CreatorPick`
      }
    ];
  }, [fullAffiliateLink, personalizeScripts, creatorDisplayName, creatorChannelName]);

  const filteredPromoTemplates = useMemo(() => {
    if (promoCategory === "ALL") return promoTemplates;
    return promoTemplates.filter((t) => t.category === promoCategory);
  }, [promoTemplates, promoCategory]);

  const handleCopyFullLaunchPack = () => {
    const desc = promoTemplates.find((t) => t.id === "yt_desc")?.text || "";
    const pin = promoTemplates.find((t) => t.id === "yt_pin")?.text || "";
    const tags = promoTemplates.find((t) => t.id === "hashtag_pack")?.text || "";
    const bundle = `=== VIDEO DESCRIPTION ===\n${desc}\n\n=== PINNED COMMENT ===\n${pin}\n\n=== HASHTAGS ===\n${tags}`;
    copyToClipboard(bundle, "Complete Launch Pack Copied! 🚀", "launch_pack");
  };

  // QR Server URL with custom color options
  const qrImageUrl = useMemo(() => {
    const colorMap = {
      classic: { color: "0b0d17", bg: "ffffff" },
      gold: { color: "92400e", bg: "fffbeb" },
      indigo: { color: "312e81", bg: "eef2ff" }
    };
    const palette = colorMap[qrColorMode] || colorMap.classic;
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=${palette.color}&bgcolor=${palette.bg}&data=${encodeURIComponent(
      fullAffiliateLink
    )}&margin=12`;
  }, [fullAffiliateLink, qrColorMode]);

  const activeFlexTheme =
    FLEX_THEMES.find((t) => t.id === flexThemeId) || FLEX_THEMES[0];

  // Zero-dependency HD PNG Exporter for Official Creator Pass
  const handleDownloadFlexCardPng = () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 680;
      const ctx = canvas.getContext("2d");
      if (!ctx) return showToast("Canvas export unavailable", "error");

      // Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 1080, 680);
      bgGrad.addColorStop(0, activeFlexTheme.bgHex1);
      bgGrad.addColorStop(0.55, activeFlexTheme.bgHex2);
      bgGrad.addColorStop(1, activeFlexTheme.bgHex1);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 680);

      // Subtle luxury border
      ctx.strokeStyle = activeFlexTheme.accentHex;
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, 1032, 632);

      // Top brand header
      ctx.fillStyle = activeFlexTheme.accentHex;
      ctx.font = "bold 24px sans-serif";
      ctx.fillText("★  VEDOXA OFFICIAL VIP PARTNER PASS", 64, 90);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 22px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(stats.currentTier.name.toUpperCase(), 1016, 90);
      ctx.textAlign = "left";

      // Creator Name Spotlight
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 62px sans-serif";
      ctx.fillText(creatorDisplayName.slice(0, 26), 64, 210);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 28px sans-serif";
      ctx.fillText(creatorChannelName.slice(0, 42), 64, 260);

      // Divider
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(64, 310);
      ctx.lineTo(1016, 310);
      ctx.stroke();

      // 3 KPI Boxes
      const cards = [
        { label: "BOOKS SOLD", val: stats.sales.toLocaleString("en-IN"), color: "#ffffff" },
        { label: "ROYALTY CUT", val: stats.currentTier.commission, color: activeFlexTheme.accentHex },
        {
          label: "TOTAL EARNED",
          val: streamerPrivacyMode
            ? "₹•••••"
            : `₹${stats.totalEarned.toLocaleString("en-IN")}`,
          color: "#6ee7b7"
        }
      ];

      cards.forEach((c, i) => {
        const x = 64 + i * 324;
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fillRect(x, 355, 300, 170);
        ctx.strokeStyle = "rgba(255,255,255,0.14)";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, 355, 300, 170);

        ctx.fillStyle = "#94a3b8";
        ctx.font = "bold 18px sans-serif";
        ctx.fillText(c.label, x + 26, 405);

        ctx.fillStyle = c.color;
        ctx.font = "900 46px sans-serif";
        ctx.fillText(c.val, x + 26, 478);
      });

      // Footer ID & Signature
      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 22px monospace";
      ctx.fillText(`PARTNER CODE: ${partnerCode}`, 64, 608);

      ctx.fillStyle = activeFlexTheme.accentHex;
      ctx.textAlign = "right";
      ctx.fillText(
        `UID-${uniqueCreatorIdentity.signature.toUpperCase()}  •  VEDOXA.SHOP`,
        1016,
        608
      );

      const link = document.createElement("a");
      link.download = `vedoxa-vip-${uniqueCreatorIdentity.handleSlug}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("HD Creator Pass PNG downloaded! 🏆", "success");
    } catch {
      showToast("Could not export PNG — please screenshot card", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[#030408] text-slate-100 flex flex-col font-sans relative overflow-x-hidden selection:bg-amber-400/30 selection:text-amber-100">
      {/* Custom Scoped Styles for Shimmering Creator Typography & Silk Scrollbars */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .studio-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .studio-scroll::-webkit-scrollbar-track { background: transparent; }
        .studio-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 999px; }
        .studio-scroll::-webkit-scrollbar-thumb:hover { background: rgba(251,191,36,0.4); }
        @keyframes slowFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-16px) scale(1.04); }
        }
        @keyframes goldShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-aura { animation: slowFloat 12s ease-in-out infinite; }
        .creator-name-shimmer {
          background-size: 220% auto;
          animation: goldShimmer 6s ease infinite;
        }
        .animate-orbit { animation: spinSlow 18s linear infinite; }
      `}</style>

      {/* ====================================================================
          ULTRA-LUXURY OBSIDIAN AURORA AMBIENT BACKDROP
         ==================================================================== */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-48 left-[12%] w-[720px] h-[720px] bg-indigo-600/15 blur-[170px] rounded-full animate-aura" />
        <div className="absolute top-1/4 -right-36 w-[580px] h-[580px] bg-amber-500/12 blur-[155px] rounded-full" />
        <div className="absolute -bottom-48 left-[28%] w-[640px] h-[640px] bg-fuchsia-600/10 blur-[165px] rounded-full" />
        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "28px 28px"
          }}
        />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
      </div>

      {/* ====================================================================
          FLOATING GLASS TOAST NOTIFICATION
         ==================================================================== */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -32, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -22, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 460, damping: 30 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none px-4 w-full max-w-md flex justify-center"
          >
            <div
              className={`px-5 py-3.5 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl font-semibold text-sm border flex items-center gap-3 ${
                toast.type === "success"
                  ? "bg-[#061e16]/95 text-emerald-200 border-emerald-400/45"
                  : toast.type === "error"
                  ? "bg-[#250911]/95 text-rose-200 border-rose-400/45"
                  : "bg-[#111328]/95 text-indigo-200 border-indigo-400/45"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
              ) : toast.type === "error" ? (
                <AlertTriangle size={18} className="text-rose-400 shrink-0" />
              ) : (
                <Sparkles size={18} className="text-amber-300 shrink-0" />
              )}
              <span>{toast.msg}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          UPGRADED QR CODE STUDIO MODAL
         ==================================================================== */}
      <AnimatePresence>
        {showQrModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowQrModal(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-lg z-[999] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 18 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-b from-[#131524] to-[#080910] border border-white/15 rounded-[2.25rem] p-7 max-w-sm w-full text-center shadow-[0_0_95px_rgba(251,191,36,0.2)] relative overflow-hidden"
            >
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-52 h-52 bg-amber-500/20 blur-3xl rounded-full pointer-events-none" />
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold mb-3">
                <Sparkles size={13} /> Creator Overlay QR Studio
              </div>
              <h3 className="text-xl font-black text-white mb-0.5">
                {creatorDisplayName}
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Drop this branded QR on your YouTube Shorts, Videos, or Stories!
              </p>

              {/* QR Theme Switcher */}
              <div className="flex items-center justify-center gap-2 mb-4">
                {[
                  { id: "classic", label: "Classic Noir" },
                  { id: "gold", label: "Royal Gold" },
                  { id: "indigo", label: "Electric Indigo" }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setQrColorMode(opt.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition ${
                      qrColorMode === opt.id
                        ? "bg-amber-400 text-black shadow"
                        : "bg-white/5 text-slate-400 hover:text-white border border-white/10"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="bg-white p-3.5 rounded-3xl inline-block shadow-2xl mb-4 ring-4 ring-white/10">
                <img
                  src={qrImageUrl}
                  alt="Partner Affiliate QR Code"
                  className="w-48 h-48 rounded-2xl"
                />
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-800 mt-2">
                  VEDOXA VIP • {partnerCode}
                </p>
              </div>

              <div className="bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-[11px] font-mono text-amber-300 truncate mb-5">
                {fullAffiliateLink}
              </div>

              <div className="flex gap-2.5">
                <button
                  onClick={handleCopyLink}
                  className="flex-1 bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-black font-black py-3 rounded-xl text-sm transition flex items-center justify-center gap-2"
                >
                  <Copy size={15} /> Copy Link
                </button>
                <a
                  href={qrImageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 bg-white/10 hover:bg-white/15 text-white font-bold py-3 rounded-xl text-sm transition flex items-center justify-center"
                  title="Open HD QR Image"
                >
                  <Download size={16} />
                </a>
                <button
                  onClick={() => setShowQrModal(false)}
                  className="px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-bold py-3 rounded-xl text-sm transition"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          OFFICIAL CREATOR PASS / FLEX CARD STUDIO MODAL (WITH HD PNG EXPORT)
         ==================================================================== */}
      <AnimatePresence>
        {showFlexModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFlexModal(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-lg z-[999] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0a0b12] border border-white/15 rounded-[2.25rem] p-6 max-w-md w-full shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <Palette size={18} className="text-amber-400" /> Official Creator Pass
                  </h3>
                  <p className="text-xs text-slate-400">
                    Download HD PNG or flex your Verified Vedoxa Card on Stories!
                  </p>
                </div>
                <button
                  onClick={() => setShowFlexModal(false)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center text-xs transition"
                >
                  ✕
                </button>
              </div>

              {/* Theme Picker */}
              <div className="flex items-center gap-2">
                {FLEX_THEMES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setFlexThemeId(t.id)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold border transition ${
                      flexThemeId === t.id
                        ? "bg-white/15 border-white/35 text-white shadow"
                        : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* The Shareable Holographic Creator Pass */}
              <div
                className={`relative rounded-[1.75rem] p-6 bg-gradient-to-br ${activeFlexTheme.bg} border ${activeFlexTheme.border} overflow-hidden shadow-2xl`}
              >
                <div
                  className={`absolute -top-14 -right-14 w-44 h-44 ${activeFlexTheme.orb1} blur-3xl rounded-full pointer-events-none`}
                />
                <div
                  className={`absolute -bottom-16 -left-10 w-44 h-44 ${activeFlexTheme.orb2} blur-3xl rounded-full pointer-events-none`}
                />

                <div className="relative z-10 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-white/90">
                      <Crown size={14} className={activeFlexTheme.accent} /> VEDOXA VIP
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold text-white">
                      {stats.currentTier.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-300/30 to-white/5 border border-white/25 flex items-center justify-center text-xl font-black text-white shadow-lg shrink-0">
                      {creatorInitials}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-amber-100 to-amber-300 truncate">
                        {creatorDisplayName}
                      </h4>
                      <p className="text-xs text-slate-300 truncate">
                        {creatorChannelName}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 pt-2">
                    <div className="bg-black/45 border border-white/10 rounded-2xl p-3 text-center">
                      <p className="text-[10px] uppercase text-slate-400 font-bold">
                        Books Sold
                      </p>
                      <p className="text-lg font-black text-white">{stats.sales}</p>
                    </div>
                    <div className="bg-black/45 border border-white/10 rounded-2xl p-3 text-center">
                      <p className="text-[10px] uppercase text-slate-400 font-bold">
                        Royalty Cut
                      </p>
                      <p className={`text-lg font-black ${activeFlexTheme.accent}`}>
                        {stats.currentTier.commission}
                      </p>
                    </div>
                    <div className="bg-black/45 border border-white/10 rounded-2xl p-3 text-center">
                      <p className="text-[10px] uppercase text-slate-400 font-bold">
                        Earned
                      </p>
                      <p className="text-lg font-black text-emerald-300">
                        {streamerPrivacyMode
                          ? "₹••••"
                          : `₹${stats.totalEarned.toLocaleString("en-IN")}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono text-slate-300">
                    <span>ID: {partnerCode}</span>
                    <span className={activeFlexTheme.accent}>
                      #{uniqueCreatorIdentity.signature.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  onClick={handleDownloadFlexCardPng}
                  className="flex-1 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold py-3.5 rounded-2xl text-xs sm:text-sm transition flex items-center justify-center gap-2"
                >
                  <Download size={16} className="text-amber-300" /> Save HD PNG
                </button>
                <button
                  onClick={() =>
                    copyToClipboard(
                      `🏆 Proud Verified ${stats.currentTier.name} Partner at Vedoxa! Grab my exclusive book discount here: ${fullAffiliateLink}`,
                      "Flex caption + unique link copied!",
                      "flex_copy"
                    )
                  }
                  className="flex-1 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-black py-3.5 rounded-2xl text-xs sm:text-sm transition hover:brightness-110 flex items-center justify-center gap-2"
                >
                  <Share2 size={16} /> Copy Flex Caption
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          TOP FLOATING GLASS HEADER NAVIGATION
         ==================================================================== */}
      <header className="sticky top-0 z-40 backdrop-blur-2xl bg-[#030408]/80 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.09] hover:border-amber-400/35 px-4 py-2.5 rounded-2xl text-white font-semibold text-sm transition-all duration-200"
          >
            <ChevronLeft
              size={18}
              className="text-slate-400 group-hover:text-amber-300 group-hover:-translate-x-0.5 transition-transform"
            />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-2">
            {viewState === "DASHBOARD" && (
              <>
                <button
                  onClick={handleSyncLiveStats}
                  disabled={isSyncingStats}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold bg-white/[0.04] hover:bg-white/[0.09] text-slate-300 hover:text-white border border-white/[0.09] transition disabled:opacity-50"
                  title="Sync latest clicks, sales & messages"
                >
                  <RefreshCw
                    size={14}
                    className={isSyncingStats ? "animate-spin text-amber-300" : "text-emerald-400"}
                  />
                  <span className="hidden lg:inline">Sync Live</span>
                </button>

                <button
                  onClick={() => setShowFlexModal(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold bg-amber-400/10 hover:bg-amber-400/20 text-amber-300 border border-amber-400/30 transition"
                >
                  <Award size={14} />
                  <span>Creator Pass</span>
                </button>

                <button
                  onClick={() => {
                    const nextState = !streamerPrivacyMode;
                    setStreamerPrivacyMode(nextState);
                    showToast(
                      nextState
                        ? "Streamer Privacy On: UPI & earnings masked for screenshots!"
                        : "Privacy Mode Off: Full numbers visible",
                      "info"
                    );
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all ${
                    streamerPrivacyMode
                      ? "bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/45 shadow-[0_0_20px_rgba(217,70,239,0.22)]"
                      : "bg-white/[0.04] text-slate-300 border-white/[0.09] hover:text-white hover:bg-white/[0.08]"
                  }`}
                  title="Mask UPI ID and payout amounts while screen recording"
                >
                  {streamerPrivacyMode ? <EyeOff size={15} /> : <Eye size={15} />}
                  <span className="hidden md:inline">
                    {streamerPrivacyMode ? "Streamer Safe" : "Flex Privacy"}
                  </span>
                </button>
              </>
            )}

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-500/15 via-indigo-500/15 to-fuchsia-500/15 border border-white/15 text-xs font-black tracking-wide text-white shadow-inner">
              <Crown size={14} className="text-amber-400" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-white to-indigo-200">
                Vedoxa Studio
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN CONTENT CONTAINER
         ==================================================================== */}
      <main className="max-w-7xl mx-auto w-full flex-1 flex flex-col px-4 sm:px-6 py-7">
        {loading || viewState === "LOADING" ? (
          <div className="flex-1 flex flex-col items-center justify-center py-32">
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-amber-500/15 to-indigo-500/15 border border-amber-400/35 flex items-center justify-center shadow-[0_0_60px_rgba(251,191,36,0.22)]">
                <RefreshCw className="animate-spin text-amber-300" size={36} />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-400 border-4 border-[#030408] animate-ping" />
            </div>
            <h3 className="text-xl font-black text-white mb-1 tracking-tight">
              Syncing Vedoxa Creator Studio...
            </h3>
            <p className="text-slate-400 text-sm">
              Authenticating your VIP partner identity & real-time royalties
            </p>
          </div>
        ) : viewState === "UNAUTHORIZED" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="my-auto text-center py-16 px-7 bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/15 rounded-[2.5rem] max-w-lg mx-auto w-full backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.75)] relative overflow-hidden"
          >
            <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-64 h-64 bg-rose-500/20 blur-3xl rounded-full pointer-events-none" />
            <div className="w-20 h-20 rounded-3xl bg-rose-500/10 border border-rose-400/30 flex items-center justify-center mx-auto mb-6 text-rose-400 shadow-lg">
              <ShieldAlert size={38} />
            </div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs font-black uppercase tracking-widest mb-3">
              VIP Members Only
            </span>
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">
              Creator Access Required
            </h2>
            <p className="text-slate-400 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
              Sign in to your Vedoxa account to unlock your Influencer Partner
              Studio, mint your unique VIP link, and track instant 40%+ royalties.
            </p>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:brightness-110 text-black font-black px-8 py-4 rounded-2xl transition-all shadow-[0_12px_35px_rgba(251,191,36,0.3)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Go to Sign In</span>
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        ) : viewState === "ENTER_CODE" ? (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="max-w-md mx-auto w-full my-auto py-8"
          >
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-400/20 via-indigo-500/20 to-fuchsia-500/20 rounded-3xl border border-amber-400/35 text-amber-300 mb-6 shadow-[0_0_45px_rgba(251,191,36,0.2)]"
              >
                <KeyRound size={36} />
              </motion.div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-bold mb-3">
                <Sparkles size={12} /> Private Invitation Vault
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white mb-2 tracking-tight">
                Unlock Partner Studio
              </h1>
              <p className="text-slate-400 text-sm">
                Enter your 8-character secret invitation code provided by the
                Vedoxa Admin team.
              </p>
            </div>

            <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/15 p-7 sm:p-8 rounded-[2.25rem] shadow-2xl relative overflow-hidden">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Secret Partner Code
                </label>
                <span className="text-xs font-mono text-amber-300 font-bold">
                  {codeInput.length}/8 chars
                </span>
              </div>

              <input
                type="text"
                placeholder="VDX8A9B2"
                maxLength={8}
                value={codeInput}
                onChange={(e) =>
                  setCodeInput(
                    e.target.value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase()
                  )
                }
                onKeyDown={(e) =>
                  e.key === "Enter" && codeInput.length === 8 && handleVerifyCode()
                }
                className="w-full bg-black/70 border border-white/15 focus:border-amber-400 rounded-2xl px-4 py-4 text-amber-200 text-center font-mono text-2xl tracking-[0.45em] outline-none mb-4 uppercase transition-all shadow-inner placeholder:text-slate-700"
              />

              {/* Visual 8-character golden progress segments */}
              <div className="grid grid-cols-8 gap-1.5 mb-6">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx < codeInput.length
                        ? "bg-gradient-to-r from-amber-400 to-orange-500 shadow-[0_0_10px_rgba(251,191,36,0.8)]"
                        : "bg-white/10"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleVerifyCode}
                disabled={isProcessing || codeInput.length < 8}
                className="w-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:brightness-110 text-black font-black py-4 rounded-2xl transition-all disabled:opacity-40 flex items-center justify-center gap-2 shadow-[0_12px_35px_rgba(251,191,36,0.28)]"
              >
                {isProcessing ? (
                  <RefreshCw className="animate-spin" size={20} />
                ) : (
                  <>
                    <span>Verify & Unlock Studio</span>
                    <Zap size={18} />
                  </>
                )}
              </button>

              {isPlaceholderSupabase && (
                <button
                  onClick={() => setCodeInput("VDX8A9B2")}
                  className="w-full mt-3.5 py-2 text-xs text-amber-300/85 hover:text-amber-200 font-semibold transition"
                >
                  ✨ Tap to auto-fill demo code:{" "}
                  <span className="font-mono font-black underline">VDX8A9B2</span>
                </button>
              )}
            </div>
          </motion.div>
        ) : viewState === "SETUP_PROFILE" ? (
          <motion.div
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="max-w-lg mx-auto w-full my-auto py-6"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-fuchsia-500/20 to-indigo-500/20 rounded-3xl border border-fuchsia-400/35 text-fuchsia-300 mb-4 shadow-[0_0_35px_rgba(217,70,239,0.22)]">
                <UserPlus size={32} />
              </div>
              <h1 className="text-3xl font-black text-white mb-2 tracking-tight">
                Creator Profile Setup
              </h1>
              <p className="text-slate-400 text-sm">
                Personalize your unique Vedoxa creator link & configure weekly
                UPI royalty payouts.
              </p>
            </div>

            <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/15 p-7 sm:p-8 rounded-[2.25rem] shadow-2xl flex flex-col gap-5">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 block">
                  Your Full Name / Creator Alias
                </label>
                <input
                  type="text"
                  placeholder="e.g. Aarav Sharma"
                  value={setupForm.fullName}
                  onChange={(e) =>
                    setSetupForm({ ...setupForm, fullName: e.target.value })
                  }
                  className="w-full bg-black/60 border border-white/15 focus:border-amber-400 rounded-2xl px-4 py-3.5 text-white outline-none transition"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 block">
                  YouTube Channel / Instagram Handle
                </label>
                <input
                  type="text"
                  placeholder="e.g. @SpiritualWisdomOfficial"
                  value={setupForm.channelName}
                  onChange={(e) =>
                    setSetupForm({ ...setupForm, channelName: e.target.value })
                  }
                  className="w-full bg-black/60 border border-white/15 focus:border-amber-400 rounded-2xl px-4 py-3.5 text-white outline-none transition"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 block">
                  Instant Payout UPI ID / Bank Handle
                </label>
                <input
                  type="text"
                  placeholder="yourname@okaxis"
                  value={setupForm.paymentUpi}
                  onChange={(e) =>
                    setSetupForm({ ...setupForm, paymentUpi: e.target.value })
                  }
                  className="w-full bg-black/60 border border-white/15 focus:border-amber-400 rounded-2xl px-4 py-3.5 text-white font-mono outline-none transition"
                />
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Royalties are settled automatically every week directly to this
                  UPI handle.
                </p>
              </div>

              <button
                onClick={handleSetupProfile}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-amber-400 via-orange-400 to-fuchsia-500 hover:brightness-110 text-black font-black py-4 rounded-2xl mt-2 transition-all flex items-center justify-center gap-2 shadow-[0_12px_35px_rgba(251,191,36,0.28)] disabled:opacity-50"
              >
                {isProcessing ? (
                  <RefreshCw className="animate-spin" size={20} />
                ) : (
                  <>
                    <span>Launch My Creator Studio</span>
                    <Rocket size={18} />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ) : (
          /* ==================================================================
             MAIN ROYAL CREATOR DASHBOARD
             ================================================================== */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-6 w-full pb-20"
          >
            {/* 1. GRAND ROYAL CREATOR SPOTLIGHT HERO BANNER */}
            <section className="relative bg-gradient-to-br from-[#141528] via-[#090a12] to-[#1a111f] border border-amber-400/25 rounded-[2.5rem] p-6 sm:p-9 lg:p-10 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
              {/* Top Metallic Crown Rim Highlight */}
              <div className="absolute top-0 inset-x-12 h-[2px] bg-gradient-to-r from-transparent via-amber-400/75 to-transparent" />
              <div className="absolute -top-32 left-1/4 w-[440px] h-[440px] bg-indigo-500/18 blur-[125px] rounded-full pointer-events-none" />
              <div className="absolute -bottom-32 right-6 w-[380px] h-[380px] bg-amber-500/16 blur-[110px] rounded-full pointer-events-none" />

              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                {/* Left: Royal Monogram Crest + Grand Creator Name Showcase */}
                <div className="flex flex-col sm:flex-row items-center lg:items-center gap-6 text-center sm:text-left flex-1 min-w-0">
                  {/* Orbiting Golden Monogram Emblem */}
                  <div className="relative shrink-0">
                    <div className="absolute -inset-2 rounded-[2rem] border border-dashed border-amber-400/35 animate-orbit pointer-events-none" />
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[1.85rem] bg-gradient-to-br from-amber-300 via-orange-400 to-fuchsia-500 p-[2.5px] shadow-[0_0_55px_rgba(251,191,36,0.32)]">
                      <div className="w-full h-full rounded-[1.72rem] bg-gradient-to-b from-[#131424] to-[#080910] flex flex-col items-center justify-center relative overflow-hidden">
                        <Crown size={15} className="text-amber-300/90 mb-0.5" />
                        <span className="text-3xl sm:text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-amber-100 via-white to-amber-300">
                          {creatorInitials}
                        </span>
                      </div>
                    </div>
                    <span
                      className="absolute -bottom-1.5 -right-1.5 w-9 h-9 rounded-2xl bg-[#090a12] border border-emerald-400/60 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.45)]"
                      title="Verified Vedoxa Partner"
                    >
                      <ShieldCheck size={18} />
                    </span>
                  </div>

                  {/* Creator Name & Identity Stack */}
                  <div className="space-y-3 min-w-0 flex-1">
                    <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-200 text-[11px] font-black tracking-widest uppercase shadow-sm">
                        <Sparkles size={12} className="text-amber-300" /> Official VIP Creator
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold ${stats.currentTier.badgeBg} ${stats.currentTier.border}`}
                      >
                        <Award size={12} /> {stats.currentTier.name} •{" "}
                        {stats.currentTier.commission} Cut
                      </span>
                    </div>

                    {/* MAGNIFICENT CREATOR NAME DISPLAY */}
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300/75 mb-1">
                        Welcome Back, Creator
                      </p>
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 via-50% to-indigo-200 creator-name-shimmer drop-shadow-[0_6px_30px_rgba(251,191,36,0.22)] break-words">
                        {creatorDisplayName}
                      </h1>
                    </div>

                    {/* Channel, Partner Code & Unique Signature Pills */}
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs text-slate-300 pt-1">
                      <span className="inline-flex items-center gap-1.5 bg-white/[0.06] border border-white/12 px-3.5 py-1.5 rounded-xl shadow-sm">
                        <Youtube size={14} className="text-rose-400 shrink-0" />
                        <strong className="text-white">{creatorChannelName}</strong>
                      </span>

                      <button
                        onClick={() =>
                          copyToClipboard(
                            partnerCode,
                            `Partner Code ${partnerCode} copied!`,
                            "partner_code"
                          )
                        }
                        className="inline-flex items-center gap-1.5 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 px-3.5 py-1.5 rounded-xl font-mono transition"
                        title="Click to copy Partner Code"
                      >
                        <span className="text-amber-200/75">Code:</span>
                        <strong className="text-amber-300">{partnerCode}</strong>
                        {copiedKey === "partner_code" ? (
                          <Check size={12} className="text-emerald-400" />
                        ) : (
                          <Copy size={12} className="text-amber-300/70" />
                        )}
                      </button>

                      <span className="inline-flex items-center gap-1.5 bg-indigo-500/12 border border-indigo-400/25 px-3.5 py-1.5 rounded-xl font-mono text-indigo-200">
                        <Fingerprint size={13} className="text-indigo-300" />
                        <span>UID-{uniqueCreatorIdentity.signature.toUpperCase()}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Glass Creator Level & Next Tier Card */}
                <div className="w-full lg:w-[350px] bg-black/55 backdrop-blur-2xl border border-white/15 rounded-3xl p-5 shrink-0 space-y-3.5 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                      <Flame size={15} className="text-amber-400" /> Royalty Milestone
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-300">
                      {stats.sales} / {stats.nextTier ? stats.nextTier.minSales : "MAX"}{" "}
                      Sales
                    </span>
                  </div>

                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden p-0.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.progressPercent}%` }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      className={`h-full rounded-full bg-gradient-to-r ${stats.currentTier.color}`}
                    />
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {stats.nextTier ? (
                      <>
                        Only{" "}
                        <strong className="text-white">
                          {Math.max(0, stats.nextTier.minSales - stats.sales)} more books
                        </strong>{" "}
                        to unlock{" "}
                        <span className="text-amber-300 font-bold">
                          {stats.nextTier.name} ({stats.nextTier.commission} Cut)
                        </span>
                      </>
                    ) : (
                      <span className="text-emerald-300 font-bold">
                        🏆 Maximum Diamond Legend Tier Unlocked!
                      </span>
                    )}
                  </p>

                  <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Clock size={12} className="text-indigo-400" /> Weekly UPI Settlement
                    </span>
                    <button
                      onClick={() => setShowFlexModal(true)}
                      className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1 transition"
                    >
                      VIP Pass <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. UNIQUE BRANDED LINK STUDIO (PERSONALIZED + 100% TRACKING SAFE) */}
            <section className="relative bg-gradient-to-br from-[#141226]/95 via-[#0b0d17] to-[#1a1310]/85 backdrop-blur-2xl border border-amber-400/25 rounded-[2.25rem] p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.65)] overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 blur-[90px] rounded-full pointer-events-none" />

              <div className="relative z-10 space-y-5">
                {/* Header Row + Unique Style Selector */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-black uppercase tracking-wider mb-1">
                      <Wand2 size={14} /> Unique Creator Link Studio
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-white">
                      Your Signature Magic Affiliate Link
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                      Uniquely fingerprinted to{" "}
                      <span className="text-white font-semibold">
                        {creatorChannelName}
                      </span>{" "}
                      — unlocks automatic follower discounts & instant{" "}
                      <span className="text-emerald-400 font-bold">
                        {stats.currentTier.commission} commission
                      </span>
                      .
                    </p>
                  </div>

                  {/* Link Style Switcher Pills */}
                  <div className="inline-flex flex-wrap items-center gap-1.5 bg-black/55 p-1.5 rounded-2xl border border-white/10 self-start lg:self-auto">
                    {[
                      { id: "VIP_SIGNATURE", label: "✨ VIP Branded" },
                      { id: "CLEAN_CLASSIC", label: "⚡ Classic Clean" },
                      { id: "CAMPAIGN_PRO", label: "🎯 Custom Campaign" }
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setLinkStyle(mode.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                          linkStyle === mode.id
                            ? "bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-md"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Custom Campaign Name Input when in CAMPAIGN_PRO mode */}
                <AnimatePresence>
                  {linkStyle === "CAMPAIGN_PRO" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-black/45 border border-amber-400/30 rounded-2xl p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <span className="text-xs font-bold text-amber-300 whitespace-nowrap flex items-center gap-1.5">
                          <Link2 size={15} /> Custom Campaign Tag:
                        </span>
                        <input
                          type="text"
                          value={customCampaignSlug}
                          onChange={(e) => setCustomCampaignSlug(e.target.value)}
                          placeholder="e.g. sunday-podcast, diwali-drop, viral-reel"
                          className="flex-1 bg-white/[0.05] border border-white/10 focus:border-amber-400 rounded-xl px-3.5 py-2 text-xs text-white font-mono outline-none"
                        />
                        <span className="text-[11px] text-slate-400">
                          Auto-embeds your unique ID{" "}
                          <strong className="text-white font-mono">
                            {uniqueCreatorIdentity.signature}
                          </strong>
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Live Glowing Link Display + Action Suite */}
                <div className="flex flex-col xl:flex-row items-stretch xl:items-center gap-3">
                  <div className="flex-1 bg-black/75 border border-amber-400/35 rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 shadow-inner overflow-hidden">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_10px_#34d399]" />
                      <span className="font-mono text-xs sm:text-sm text-amber-200 truncate select-all">
                        {fullAffiliateLink}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => openExternal(fullAffiliateLink)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition"
                        title="Test your live link in new tab"
                      >
                        <ExternalLink size={14} />
                      </button>
                      <span className="hidden sm:inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                        Live Tracking
                      </span>
                    </div>
                  </div>

                  {/* Quick Copy, QR, WhatsApp, Telegram, X Buttons */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={handleCopyLink}
                      className="flex-1 sm:flex-initial bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:brightness-110 text-black px-6 py-3.5 rounded-2xl font-black text-sm transition whitespace-nowrap flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(251,191,36,0.3)]"
                    >
                      {copiedKey === "main_link" ? (
                        <>
                          <Check size={17} /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={17} /> Copy Link
                        </>
                      )}
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowQrModal(true)}
                      className="bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white px-4 py-3.5 rounded-2xl transition flex items-center gap-2 text-xs font-bold"
                      title="Generate Branded QR Code"
                    >
                      <QrCode size={18} className="text-amber-300" />
                      <span className="hidden 2xl:inline">QR Studio</span>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={shareToWhatsApp}
                      className="bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 px-3.5 py-3.5 rounded-2xl transition text-xs font-bold flex items-center gap-1.5"
                      title="Share directly on WhatsApp"
                    >
                      <Share2 size={15} />
                      <span>WhatsApp</span>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={shareToTelegram}
                      className="bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-300 px-3.5 py-3.5 rounded-2xl transition text-xs font-bold flex items-center gap-1.5"
                      title="Share directly on Telegram"
                    >
                      <Send size={14} />
                      <span>Telegram</span>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={shareToX}
                      className="bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-slate-200 px-3.5 py-3.5 rounded-2xl transition text-xs font-bold"
                      title="Post directly on X / Twitter"
                    >
                      𝕏
                    </motion.button>
                  </div>
                </div>

                {/* Quick Platform Tracking Source Tags */}
                <div className="pt-3.5 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 mr-1">
                    Source Tag:
                  </span>
                  {[
                    { label: "All Platforms", value: "" },
                    { label: "🎬 YouTube Video", value: "youtube" },
                    { label: "⚡ YT Shorts", value: "yt_shorts" },
                    { label: "📸 Instagram Bio", value: "ig_bio" },
                    { label: "💬 Pinned Comment", value: "pinned_comment" },
                    { label: "📢 Telegram", value: "telegram" }
                  ].map((tag) => (
                    <button
                      key={tag.value}
                      onClick={() => setSelectedSourceTag(tag.value)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        selectedSourceTag === tag.value
                          ? "bg-indigo-500/25 text-indigo-100 border border-indigo-400/50 shadow-sm"
                          : "bg-white/[0.03] text-slate-400 border border-white/[0.07] hover:text-white hover:bg-white/[0.08]"
                      }`}
                    >
                      {tag.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. PREMIUM KPI GLASS CARDS GRID */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Link Views */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-sky-400/40 p-5 sm:p-6 rounded-3xl transition-colors group overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 w-24 h-24 bg-sky-500/15 blur-2xl rounded-full group-hover:bg-sky-500/25 transition" />
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform">
                    <Eye size={21} />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-400/20">
                    Live Traffic
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Link Views
                </p>
                <p className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  {stats.clicks.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  Avg <strong className="text-sky-300">₹{stats.epc}</strong> earned / click
                </p>
              </motion.div>

              {/* Books Sold */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-fuchsia-400/40 p-5 sm:p-6 rounded-3xl transition-colors group overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 w-24 h-24 bg-fuchsia-500/15 blur-2xl rounded-full group-hover:bg-fuchsia-500/25 transition" />
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-fuchsia-500/15 border border-fuchsia-400/25 flex items-center justify-center text-fuchsia-300 group-hover:scale-110 transition-transform">
                    <TrendingUp size={21} />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-400/20">
                    {stats.conversionRate}% Conv.
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Books Sold
                </p>
                <p className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  {stats.sales.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  ~₹{stats.avgRoyaltyPerSale} avg royalty / sale
                </p>
              </motion.div>

              {/* Total Earned */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="relative bg-gradient-to-br from-emerald-950/55 via-[#081511] to-black border border-emerald-400/30 hover:border-emerald-400/55 p-5 sm:p-6 rounded-3xl transition-colors group overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 w-28 h-28 bg-emerald-500/20 blur-2xl rounded-full" />
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 group-hover:scale-110 transition-transform">
                    <DollarSign size={21} />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                    {stats.currentTier.commission} Cut
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Total Earned
                </p>
                <p className="text-3xl sm:text-4xl font-black text-emerald-300 tracking-tight">
                  {streamerPrivacyMode
                    ? "₹•••••"
                    : `₹${stats.totalEarned.toLocaleString("en-IN")}`}
                </p>
                <p className="text-xs text-emerald-400/75 mt-2">
                  {streamerPrivacyMode
                    ? "Payout masked"
                    : `₹${stats.totalPaid.toLocaleString("en-IN")} settled (${stats.paidRatio}%)`}
                </p>
              </motion.div>

              {/* Pending Payout */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className="relative bg-gradient-to-br from-amber-950/55 via-[#171006] to-black border border-amber-400/30 hover:border-amber-400/55 p-5 sm:p-6 rounded-3xl transition-colors group overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 w-28 h-28 bg-amber-500/20 blur-2xl rounded-full" />
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                    <WalletCards size={21} />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/25">
                    Weekly Cycle
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Pending Payout
                </p>
                <p className="text-3xl sm:text-4xl font-black text-amber-300 tracking-tight">
                  {streamerPrivacyMode
                    ? "₹••••"
                    : `₹${stats.pendingPayout.toLocaleString("en-IN")}`}
                </p>
                <p className="text-xs text-amber-400/75 mt-2">
                  Direct to your saved UPI
                </p>
              </motion.div>
            </section>

            {/* 4. SLEEK SEGMENTED CREATOR STUDIO TABS */}
            <nav className="flex items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar border-b border-white/[0.08]">
              {[
                {
                  id: "OVERVIEW",
                  label: "VIP Admin Concierge & Payouts",
                  icon: MessageSquare,
                  badge: messages.length > 0 ? `${messages.length}` : null
                },
                {
                  id: "ANALYTICS",
                  label: "Performance Insights",
                  icon: BarChart3,
                  badge: "PRO"
                },
                {
                  id: "PROMO_KIT",
                  label: "Viral Scripts & Promo Kit",
                  icon: Sparkles,
                  badge: "6 READY"
                },
                {
                  id: "CALCULATOR",
                  label: "Earnings Simulator",
                  icon: Calculator
                },
                {
                  id: "TIERS",
                  label: "VIP Tiers & Perks",
                  icon: Crown
                }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-5 py-3.5 rounded-t-2xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap ${
                      isActive
                        ? "text-white bg-white/[0.07] border-t border-x border-white/15"
                        : "text-slate-400 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <Icon
                      size={16}
                      className={isActive ? "text-amber-300" : "text-slate-500"}
                    />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span
                        className={`px-2 py-0.5 text-[10px] font-black rounded-full ${
                          isActive
                            ? "bg-gradient-to-r from-amber-400 to-orange-500 text-black"
                            : "bg-white/10 text-slate-300"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                    {isActive && (
                      <motion.div
                        layoutId="activeCreatorTabIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 via-orange-400 to-fuchsia-500"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* SMOOTH ANIMATED TAB CONTENT SWITCHER */}
            <AnimatePresence mode="wait">
              {/* ==============================================================
                  TAB 1: ULTRA-PREMIUM VIP ADMIN CONCIERGE & PAYOUT VAULT
                 ============================================================== */}
              {activeTab === "OVERVIEW" && (
                <motion.div
                  key="tab-overview"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="grid lg:grid-cols-12 gap-6 lg:h-[600px]"
                >
                  {/* Left Column (4 cols): Royal Payout Vault & Editable UPI */}
                  <div className="lg:col-span-4 bg-gradient-to-b from-[#111322] via-[#0b0c15] to-[#080910] backdrop-blur-2xl border border-white/12 rounded-3xl p-6 flex flex-col justify-between gap-5 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-black uppercase tracking-wider mb-1">
                            <Rocket size={14} /> Royal Payout Vault
                          </div>
                          <h3 className="text-xl font-black text-white">
                            Partner Wallet & UPI
                          </h3>
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                          0% Fee
                        </span>
                      </div>

                      {/* Mini Wallet Summary Card */}
                      <div className="bg-gradient-to-br from-amber-500/12 via-black/60 to-emerald-500/10 border border-white/12 rounded-2xl p-4 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-400 font-semibold">
                            Lifetime Settled Ratio
                          </span>
                          <span className="text-emerald-300 font-black font-mono">
                            {stats.paidRatio}%
                          </span>
                        </div>
                        <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${stats.paidRatio}%` }}
                            transition={{ duration: 0.8 }}
                            className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 rounded-full"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                          <div className="bg-black/45 rounded-xl p-2.5 border border-white/[0.06]">
                            <p className="text-slate-400">Paid Out</p>
                            <p className="font-black text-emerald-300 font-mono text-sm">
                              {streamerPrivacyMode
                                ? "₹••••"
                                : `₹${stats.totalPaid.toLocaleString("en-IN")}`}
                            </p>
                          </div>
                          <div className="bg-black/45 rounded-xl p-2.5 border border-white/[0.06]">
                            <p className="text-slate-400">Next Payout</p>
                            <p className="font-black text-amber-300 font-mono text-sm">
                              {streamerPrivacyMode
                                ? "₹••••"
                                : `₹${stats.pendingPayout.toLocaleString("en-IN")}`}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* UPI Card with Privacy Mode + Validated Inline Editor */}
                      <div className="bg-black/60 border border-white/10 p-4 rounded-2xl">
                        <div className="flex items-center justify-between mb-1.5">
                          <p className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">
                            Saved Payout UPI ID
                          </p>
                          <button
                            onClick={() => {
                              if (isEditingUpi) {
                                setNewUpiInput(affiliateData?.payment_upi || "");
                                setIsEditingUpi(false);
                              } else {
                                setNewUpiInput(affiliateData?.payment_upi || "");
                                setIsEditingUpi(true);
                              }
                            }}
                            className="text-xs text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1"
                          >
                            <Edit3 size={12} /> {isEditingUpi ? "Cancel" : "Edit"}
                          </button>
                        </div>

                        {isEditingUpi ? (
                          <div className="flex gap-2 mt-2">
                            <input
                              type="text"
                              value={newUpiInput}
                              onChange={(e) => setNewUpiInput(e.target.value)}
                              onKeyDown={(e) =>
                                e.key === "Enter" && handleUpdateUpi()
                              }
                              placeholder="yourname@okaxis"
                              className="flex-1 bg-white/5 border border-amber-400/50 rounded-xl px-3 py-2 text-xs text-white font-mono outline-none"
                            />
                            <button
                              onClick={handleUpdateUpi}
                              disabled={isProcessing}
                              className="bg-amber-400 hover:bg-amber-300 text-black text-xs font-black px-3.5 py-2 rounded-xl transition disabled:opacity-50"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-mono text-emerald-300 break-all font-semibold">
                              {streamerPrivacyMode
                                ? "••••••••••@upi (Hidden)"
                                : affiliateData?.payment_upi || "Not configured"}
                            </p>
                            {!streamerPrivacyMode && affiliateData?.payment_upi && (
                              <button
                                onClick={() =>
                                  copyToClipboard(
                                    affiliateData.payment_upi,
                                    "UPI ID copied!",
                                    "upi_copy"
                                  )
                                }
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition shrink-0"
                                title="Copy UPI ID"
                              >
                                {copiedKey === "upi_copy" ? (
                                  <Check size={13} className="text-emerald-400" />
                                ) : (
                                  <Copy size={13} />
                                )}
                              </button>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Quick Payout Ping Action */}
                      <button
                        onClick={() =>
                          handleSendMessage(
                            `💸 Hi Admin! Requesting status on my pending payout of ₹${stats.pendingPayout.toLocaleString(
                              "en-IN"
                            )} to UPI: ${affiliateData?.payment_upi || "saved UPI"}.`
                          )
                        }
                        disabled={isSendingChat}
                        className="w-full bg-gradient-to-r from-amber-400/15 to-orange-500/15 hover:from-amber-400/25 hover:to-orange-500/25 border border-amber-400/35 text-amber-200 py-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <Zap size={14} className="text-amber-400" /> Ping Admin for
                        Payout Status
                      </button>
                    </div>

                    <div className="pt-3 border-t border-white/[0.08]">
                      <a
                        href="mailto:vedoxa1@gmail.com"
                        className="w-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-center gap-2 py-3 rounded-2xl text-white text-xs font-bold transition"
                      >
                        <Mail size={15} className="text-amber-300" /> Email VIP
                        Sponsorship Desk
                      </a>
                    </div>
                  </div>

                  {/* Right Column (8 cols): Ultra-Luxury User ↔ Admin Live Command Concierge */}
                  <div className="lg:col-span-8 bg-gradient-to-b from-[#0d0e19] to-[#07080f] border border-white/15 rounded-3xl flex flex-col overflow-hidden relative shadow-[0_25px_70px_rgba(0,0,0,0.65)] h-[540px] lg:h-full">
                    {/* Concierge Top Metallic Bar */}
                    <div className="bg-gradient-to-r from-black/75 via-[#131426]/90 to-black/75 backdrop-blur-2xl border-b border-white/10 px-6 py-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="relative shrink-0">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 via-orange-500 to-fuchsia-500 flex items-center justify-center text-black font-black text-sm shadow-[0_0_25px_rgba(251,191,36,0.3)]">
                            VX
                          </div>
                          <span className="w-3.5 h-3.5 bg-emerald-400 border-2 border-[#0d0e19] rounded-full absolute -bottom-0.5 -right-0.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-black text-white text-sm sm:text-base truncate">
                              Direct VIP Admin Concierge
                            </h3>
                            <span className="px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-[10px] font-black text-amber-300 uppercase">
                              Priority Line
                            </span>
                          </div>
                          <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>
                              Connected for <strong className="text-white">{creatorDisplayName}</strong> • Instant Partner Desk
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          user?.id && !isPlaceholderSupabase
                            ? fetchMessages(user.id).then(() =>
                                showToast("Chat synced!", "info")
                              )
                            : showToast("Live concierge is up to date", "info")
                        }
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 text-slate-300 hover:text-amber-300 transition shrink-0"
                        title="Sync messages"
                      >
                        <RefreshCw size={16} />
                      </button>
                    </div>

                    {/* Chat Messages Stream */}
                    <div
                      ref={chatRef}
                      className="flex-1 overflow-y-auto studio-scroll p-5 sm:p-6 flex flex-col gap-4 scroll-smooth"
                    >
                      <div className="text-center text-[11px] text-slate-400 bg-white/[0.03] border border-white/[0.08] rounded-full py-1.5 px-4 mx-auto my-1 flex items-center gap-1.5">
                        <ShieldCheck size={13} className="text-amber-300" />
                        <span>Direct Encrypted Creator ↔ Admin Channel</span>
                      </div>

                      {messages.map((msg, i) => {
                        const isMe = msg.sender_type === "affiliate";
                        const formattedTime = formatSafeTime(msg.created_at);
                        return (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={msg.id || `${msg.created_at}-${i}`}
                            className={`flex flex-col max-w-[85%] sm:max-w-[78%] ${
                              isMe ? "self-end items-end" : "self-start items-start"
                            }`}
                          >
                            {/* Sender Label */}
                            <span className="text-[10px] font-bold uppercase tracking-wider mb-1 px-1 flex items-center gap-1 text-slate-400">
                              {isMe ? (
                                <span className="text-indigo-300">{creatorDisplayName}</span>
                              ) : (
                                <>
                                  <Crown size={11} className="text-amber-400" />
                                  <span className="text-amber-300">Vedoxa Official Admin</span>
                                </>
                              )}
                            </span>

                            <div
                              className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                                isMe
                                  ? "bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-600 text-white rounded-tr-[4px] shadow-[0_8px_25px_rgba(99,102,241,0.3)]"
                                  : "bg-gradient-to-br from-white/[0.09] to-white/[0.04] border border-amber-400/20 text-slate-100 rounded-tl-[4px] shadow-md"
                              }`}
                            >
                              <p className="whitespace-pre-wrap break-words">
                                {msg.message}
                              </p>
                              {formattedTime && (
                                <span
                                  className={`block text-[10px] mt-1.5 ${
                                    isMe
                                      ? "text-indigo-200/80 text-right"
                                      : "text-slate-400"
                                  }`}
                                >
                                  {formattedTime}
                                </span>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}

                      {messages.length === 0 && (
                        <div className="m-auto text-center max-w-xs space-y-2.5 py-10">
                          <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center mx-auto">
                            <MessageSquare size={26} className="text-amber-300" />
                          </div>
                          <p className="text-white font-black text-base">
                            Message Vedoxa VIP Desk
                          </p>
                          <p className="text-slate-400 text-xs leading-relaxed">
                            Ask about weekly payouts, custom thumbnail banners,
                            boosted tier upgrades, or subscriber giveaway copies.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Quick One-Tap Influencer Message Chips */}
                    <div className="px-4 py-2.5 bg-black/45 border-t border-white/[0.07] flex items-center gap-2 overflow-x-auto no-scrollbar">
                      {[
                        "👋 Requesting weekly payout status",
                        "🎨 Need custom promo banners for my next video",
                        "🚀 Just posted a new video with my VIP link!",
                        "🎁 Can I get a giveaway copy for subscribers?"
                      ].map((quickMsg, idx) => (
                        <button
                          key={idx}
                          onClick={() => setChatInput(quickMsg)}
                          className="text-[11px] bg-white/[0.04] hover:bg-amber-400/15 border border-white/[0.08] hover:border-amber-400/40 text-slate-300 hover:text-amber-200 px-3 py-1.5 rounded-full whitespace-nowrap transition"
                        >
                          {quickMsg}
                        </button>
                      ))}
                    </div>

                    {/* Chat Input Bar */}
                    <div className="p-4 bg-black/75 border-t border-white/10 flex gap-2.5">
                      <input
                        type="text"
                        placeholder="Write a message to your Vedoxa Partner Manager..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                        className="flex-1 bg-white/[0.05] border border-white/12 focus:border-amber-400 rounded-2xl px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500"
                      />
                      <button
                        onClick={() => handleSendMessage()}
                        disabled={!chatInput.trim() || isSendingChat}
                        className="bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-black font-black px-5 rounded-2xl transition disabled:opacity-40 flex items-center justify-center gap-1.5 shadow-lg"
                      >
                        {isSendingChat ? (
                          <RefreshCw size={17} className="animate-spin" />
                        ) : (
                          <>
                            <Send size={17} />
                            <span className="hidden sm:inline text-xs">Send</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ==============================================================
                  TAB 2: UPGRADED PERFORMANCE INSIGHTS & CONVERSION FUNNEL
                 ============================================================== */}
              {activeTab === "ANALYTICS" && (
                <motion.div
                  key="tab-analytics"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="grid lg:grid-cols-12 gap-6"
                >
                  {/* Weekly Velocity Interactive Chart */}
                  <div className="lg:col-span-7 bg-gradient-to-b from-white/[0.05] to-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-1">
                          <BarChart3 size={14} /> 7-Day Creator Velocity
                        </span>
                        <h3 className="text-xl font-black text-white">
                          Traffic, Sales & Royalty Rhythm
                        </h3>
                      </div>

                      {/* Interactive Chart Metric Switcher */}
                      <div className="inline-flex items-center gap-1 bg-black/50 p-1 rounded-xl border border-white/10">
                        {[
                          { id: "revenue", label: "Royalty ₹" },
                          { id: "clicks", label: "Clicks" },
                          { id: "sales", label: "Sales" }
                        ].map((m) => (
                          <button
                            key={m.id}
                            onClick={() => setAnalyticsMetric(m.id)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition ${
                              analyticsMetric === m.id
                                ? "bg-amber-400 text-black"
                                : "text-slate-400 hover:text-white"
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Active Hover Summary Strip */}
                    <div className="flex items-center justify-between bg-black/40 border border-white/[0.08] rounded-2xl px-4 py-2.5 text-xs">
                      <span className="text-slate-400 font-semibold">
                        {hoveredDayIndex !== null
                          ? `${weeklyMomentum[hoveredDayIndex].day} Performance`
                          : "Hover or tap any day bar to inspect"}
                      </span>
                      <span className="font-mono font-black text-emerald-300">
                        {hoveredDayIndex !== null
                          ? `${weeklyMomentum[hoveredDayIndex].clicks} clicks • ${weeklyMomentum[hoveredDayIndex].sales} sales • ₹${weeklyMomentum[hoveredDayIndex].revenue.toLocaleString("en-IN")}`
                          : `${stats.conversionRate}% Avg Conversion • ₹${stats.epc} EPC`}
                      </span>
                    </div>

                    {/* Interactive Animated Bars */}
                    <div className="h-56 flex items-end justify-between gap-3 pt-8 px-2">
                      {weeklyMomentum.map((item, idx) => {
                        const isHovered = hoveredDayIndex === idx;
                        const tooltipValue =
                          analyticsMetric === "revenue"
                            ? `₹${item.revenue.toLocaleString("en-IN")}`
                            : analyticsMetric === "clicks"
                            ? `${item.clicks} clicks`
                            : `${item.sales} sales`;

                        return (
                          <div
                            key={item.day}
                            onMouseEnter={() => setHoveredDayIndex(idx)}
                            onMouseLeave={() => setHoveredDayIndex(null)}
                            onClick={() =>
                              setHoveredDayIndex(isHovered ? null : idx)
                            }
                            className="flex-1 flex flex-col items-center gap-2.5 h-full justify-end cursor-pointer group"
                          >
                            <div className="relative w-full flex items-end justify-center h-full">
                              {isHovered && (
                                <motion.div
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="absolute -top-9 bg-black border border-amber-400/45 text-amber-200 text-[10px] font-bold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-xl z-10"
                                >
                                  {tooltipValue}
                                </motion.div>
                              )}
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{
                                  height: `${Math.max(12, item.heightPct)}%`
                                }}
                                transition={{ duration: 0.55, delay: idx * 0.04 }}
                                className={`w-full max-w-[44px] rounded-t-xl transition-all ${
                                  isHovered
                                    ? "bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 shadow-[0_0_25px_rgba(251,191,36,0.45)]"
                                    : "bg-gradient-to-t from-indigo-600/65 via-indigo-400/75 to-sky-300/85 group-hover:brightness-125"
                                }`}
                              />
                            </div>
                            <span
                              className={`text-xs font-bold ${
                                isHovered ? "text-amber-300" : "text-slate-400"
                              }`}
                            >
                              {item.day}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Conversion Funnel & Health Scorecard */}
                  <div className="lg:col-span-5 bg-gradient-to-b from-white/[0.05] to-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-black uppercase tracking-wider text-fuchsia-300 mb-1 block">
                          Audience Funnel Health
                        </span>
                        <h3 className="text-xl font-black text-white">
                          From Click to Royalty
                        </h3>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-black border ${stats.conversionGrade.color}`}
                      >
                        {stats.conversionGrade.label}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {[
                        {
                          step: "1. Magic Link Clicks",
                          val: stats.clicks.toLocaleString("en-IN"),
                          pct: stats.clicks > 0 ? 100 : 8,
                          bar: "from-sky-400 to-indigo-500"
                        },
                        {
                          step: "2. Storefront Engaged (~26%)",
                          val: Math.round(stats.clicks * 0.26).toLocaleString("en-IN"),
                          pct: stats.clicks > 0 ? 58 : 6,
                          bar: "from-indigo-400 to-fuchsia-500"
                        },
                        {
                          step: "3. Completed Book Sales",
                          val: stats.sales.toLocaleString("en-IN"),
                          pct:
                            stats.sales > 0
                              ? Math.min(100, Math.max(16, stats.conversionRateNum * 7))
                              : 5,
                          bar: "from-amber-400 to-emerald-400"
                        }
                      ].map((row) => (
                        <div key={row.step} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-300">{row.step}</span>
                            <span className="text-white font-mono">{row.val}</span>
                          </div>
                          <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${row.pct}%` }}
                              transition={{ duration: 0.7 }}
                              className={`h-full rounded-full bg-gradient-to-r ${row.bar}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-amber-400/10 border border-amber-400/25 rounded-2xl p-4 flex items-start gap-3">
                      <Zap size={18} className="text-amber-300 shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Pro Tip: Creators who pair a{" "}
                        <strong className="text-white">Pinned Comment</strong> +{" "}
                        <strong className="text-amber-300">QR Studio Overlay</strong>{" "}
                        convert up to <strong>3.2x higher</strong> than description-only
                        links.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ==============================================================
                  TAB 3: UPGRADED VIRAL SCRIPTS & PROMO KIT
                 ============================================================== */}
              {activeTab === "PROMO_KIT" && (
                <motion.div
                  key="tab-promo"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  {/* Promo Kit Control Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-white/[0.03] border border-white/10 rounded-2xl p-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { id: "ALL", label: "All Scripts (6)" },
                        { id: "YOUTUBE", label: "YouTube" },
                        { id: "INSTAGRAM", label: "Instagram" },
                        { id: "COMMUNITY", label: "Telegram / WA" },
                        { id: "VOICEOVER", label: "Voiceover & Tags" }
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setPromoCategory(cat.id)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                            promoCategory === cat.id
                              ? "bg-amber-400 text-black shadow"
                              : "bg-white/5 text-slate-400 hover:text-white"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setPersonalizeScripts(!personalizeScripts)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                          personalizeScripts
                            ? "bg-indigo-500/20 text-indigo-200 border-indigo-400/40"
                            : "bg-white/5 text-slate-400 border-white/10"
                        }`}
                      >
                        {personalizeScripts
                          ? "✓ Name Branded"
                          : "Generic Scripts"}
                      </button>

                      <button
                        onClick={handleCopyFullLaunchPack}
                        className="px-4 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:brightness-110 transition flex items-center gap-1.5"
                      >
                        {copiedKey === "launch_pack" ? (
                          <>
                            <Check size={14} /> Pack Copied!
                          </>
                        ) : (
                          <>
                            <Copy size={14} /> Copy Full Launch Pack
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Scripts Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredPromoTemplates.map((tpl) => {
                      const Icon = tpl.icon;
                      return (
                        <div
                          key={tpl.id}
                          className="bg-gradient-to-b from-white/[0.05] to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-amber-400/35 rounded-3xl p-6 flex flex-col justify-between gap-4 transition-all group"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${tpl.accent}`}
                              >
                                <Icon size={14} /> {tpl.platform}
                              </span>
                              <span className="text-[10px] text-emerald-400 font-mono uppercase">
                                ● Auto-Synced
                              </span>
                            </div>
                            <h4 className="text-base font-black text-white mb-2.5">
                              {tpl.title}
                            </h4>
                            <pre className="bg-black/60 border border-white/[0.08] rounded-2xl p-4 text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed">
                              {tpl.text}
                            </pre>
                          </div>

                          <button
                            onClick={() =>
                              copyToClipboard(
                                tpl.text,
                                `${tpl.platform} script copied!`,
                                tpl.id
                              )
                            }
                            className="w-full bg-white/[0.06] hover:bg-gradient-to-r hover:from-amber-400 hover:to-orange-500 hover:text-black text-white font-bold py-3 rounded-2xl text-xs transition flex items-center justify-center gap-2 border border-white/10 hover:border-transparent"
                          >
                            {copiedKey === tpl.id ? (
                              <>
                                <Check size={15} /> Copied Script!
                              </>
                            ) : (
                              <>
                                <Copy size={15} /> Copy Ready-to-Post Script
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* ==============================================================
                  TAB 4: UPGRADED INTERACTIVE EARNINGS SIMULATOR + GOAL PLANNER
                 ============================================================== */}
              {activeTab === "CALCULATOR" && (
                <motion.div
                  key="tab-calc"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="bg-gradient-to-b from-white/[0.05] to-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-black uppercase tracking-wider mb-1">
                          <Sliders size={14} /> Pro Revenue Simulator
                        </div>
                        <h3 className="text-2xl font-black text-white">
                          Forecast Your Creator Royalties
                        </h3>
                      </div>

                      {/* Quick Creator Size Presets */}
                      <div className="flex items-center gap-1.5">
                        {[
                          { label: "10K Reel", views: 10000, ctr: 4, conv: 5 },
                          { label: "50K Video", views: 50000, ctr: 5, conv: 6.5 },
                          { label: "250K Viral", views: 250000, ctr: 4.5, conv: 6 }
                        ].map((p) => (
                          <button
                            key={p.label}
                            onClick={() => {
                              setCalcViews(p.views);
                              setCalcCtr(p.ctr);
                              setCalcConv(p.conv);
                            }}
                            className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-amber-400/20 border border-white/10 hover:border-amber-400/40 text-[11px] font-bold text-slate-300 hover:text-amber-200 transition"
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Slider 1: Expected Views */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300 font-semibold">
                          Expected Video / Reel Views
                        </span>
                        <span className="font-mono font-black text-amber-300">
                          {calcViews.toLocaleString("en-IN")} views
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1000}
                        max={500000}
                        step={1000}
                        value={calcViews}
                        onChange={(e) => setCalcViews(Number(e.target.value))}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>

                    {/* Slider 2: Link Click-Through Rate */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300 font-semibold">
                          Link Click-Through Rate (CTR)
                        </span>
                        <span className="font-mono font-black text-fuchsia-300">
                          {calcCtr}% (
                          {calcProjections.estimatedClicks.toLocaleString("en-IN")}{" "}
                          clicks)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0.5}
                        max={15}
                        step={0.5}
                        value={calcCtr}
                        onChange={(e) => setCalcCtr(Number(e.target.value))}
                        className="w-full accent-fuchsia-400 cursor-pointer"
                      />
                    </div>

                    {/* Slider 3: Purchase Conversion Rate */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300 font-semibold">
                          Buyer Conversion Rate
                        </span>
                        <span className="font-mono font-black text-emerald-300">
                          {calcConv}% ({calcProjections.estimatedSales} sales)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={20}
                        step={0.5}
                        value={calcConv}
                        onChange={(e) => setCalcConv(Number(e.target.value))}
                        className="w-full accent-emerald-400 cursor-pointer"
                      />
                    </div>

                    {/* Slider 4: Avg Book Price + Tier Commission Selector */}
                    <div className="grid sm:grid-cols-2 gap-4 pt-1">
                      <div className="bg-black/45 border border-white/10 rounded-2xl p-3.5 space-y-2">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-400">Avg eBook Price</span>
                          <span className="text-white font-mono">₹{bookPrice}</span>
                        </div>
                        <input
                          type="range"
                          min={99}
                          max={999}
                          step={50}
                          value={bookPrice}
                          onChange={(e) => setBookPrice(Number(e.target.value))}
                          className="w-full accent-sky-400 cursor-pointer"
                        />
                      </div>

                      <div className="bg-black/45 border border-white/10 rounded-2xl p-3.5 space-y-2">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-400">Commission Tier</span>
                          <span className="text-amber-300 font-mono">
                            {calcCommissionRate}%
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1">
                          {[40, 42, 45, 50].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => setCalcCommissionRate(rate)}
                              className={`py-1 rounded-lg text-[11px] font-bold transition ${
                                calcCommissionRate === rate
                                  ? "bg-amber-400 text-black"
                                  : "bg-white/5 text-slate-400 hover:text-white"
                              }`}
                            >
                              {rate}%
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Reverse Income Goal Planner */}
                    <div className="bg-indigo-500/10 border border-indigo-400/25 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Target size={18} className="text-indigo-300 shrink-0" />
                        <div className="text-xs">
                          <p className="text-white font-bold">
                            Monthly Target: ₹{monthlyGoal.toLocaleString("en-IN")}
                          </p>
                          <p className="text-slate-300">
                            Requires{" "}
                            <strong className="text-amber-300">
                              {calcProjections.salesNeededForGoal} book sales
                            </strong>{" "}
                            (~{calcProjections.videosNeededForGoal} videos at current stats)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[25000, 50000, 100000].map((g) => (
                          <button
                            key={g}
                            onClick={() => setMonthlyGoal(g)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                              monthlyGoal === g
                                ? "bg-indigo-400 text-black"
                                : "bg-black/40 text-slate-300 hover:text-white"
                            }`}
                          >
                            ₹{g / 1000}K
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Output Revenue Projection Card */}
                  <div className="lg:col-span-5 bg-gradient-to-br from-[#19130a] via-[#0d0e1a] to-[#170b1f] border border-amber-400/35 rounded-3xl p-6 sm:p-7 text-center space-y-5 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                      Estimated Royalty (1 Video)
                    </span>

                    <div>
                      <p className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                        ₹{calcProjections.estimatedEarnings.toLocaleString("en-IN")}
                      </p>
                      <p className="text-xs text-slate-400 mt-1.5">
                        ~{calcProjections.estimatedSales} books @ ₹
                        {calcProjections.commissionPerBook} royalty/book
                      </p>
                    </div>

                    <div className="bg-black/55 border border-white/10 rounded-2xl p-4 space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Videos / Reels per month:</span>
                        <div className="flex items-center gap-1">
                          {[2, 4, 8, 12].map((n) => (
                            <button
                              key={n}
                              onClick={() => setVideosPerMonth(n)}
                              className={`px-2 py-0.5 rounded-md font-bold transition ${
                                videosPerMonth === n
                                  ? "bg-amber-400 text-black"
                                  : "bg-white/10 text-slate-300 hover:text-white"
                              }`}
                            >
                              {n}x
                            </button>
                          ))}
                        </div>
                      </div>
                      <p className="text-2xl sm:text-3xl font-black text-emerald-300 pt-1">
                        ₹{calcProjections.monthlyPotential.toLocaleString("en-IN")}{" "}
                        <span className="text-xs font-normal text-slate-400">
                          / month
                        </span>
                      </p>
                      <p className="text-[11px] font-mono text-amber-300/85">
                        Annual Run Rate: ₹
                        {calcProjections.annualRunRate.toLocaleString("en-IN")}/yr
                      </p>
                    </div>

                    <button
                      onClick={handleCopyLink}
                      className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-black font-black py-3.5 rounded-2xl text-sm transition flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Copy size={16} /> Copy Unique Link & Start Promoting
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ==============================================================
                  TAB 5: VIP CREATOR TIERS & PERKS ROADMAP
                 ============================================================== */}
              {activeTab === "TIERS" && (
                <motion.div
                  key="tab-tiers"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
                >
                  {CREATOR_TIERS.map((tier, idx) => {
                    const isUnlocked = stats.sales >= tier.minSales;
                    const isCurrent = stats.currentTier.name === tier.name;
                    const tierRatePercent = Math.round(tier.rate * 100);

                    return (
                      <div
                        key={tier.name}
                        className={`rounded-3xl p-6 border transition-all flex flex-col justify-between relative overflow-hidden ${
                          isCurrent
                            ? `bg-gradient-to-b from-[#1a1529] to-[#080910] border-amber-400/60 ${tier.glow}`
                            : isUnlocked
                            ? "bg-white/[0.04] border-emerald-400/30"
                            : "bg-white/[0.02] border-white/[0.08] opacity-80 hover:opacity-100"
                        }`}
                      >
                        {isCurrent && (
                          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-orange-400 to-fuchsia-500" />
                        )}
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <span
                              className={`text-xs font-bold px-3 py-1 rounded-full border ${tier.badgeBg} ${tier.border}`}
                            >
                              Tier {idx + 1}
                            </span>
                            {isCurrent ? (
                              <span className="text-[11px] font-black text-amber-300 uppercase">
                                ● Active
                              </span>
                            ) : isUnlocked ? (
                              <span className="text-[11px] font-bold text-emerald-400">
                                ✓ Unlocked
                              </span>
                            ) : (
                              <span className="text-[11px] text-slate-500">
                                {tier.minSales}+ Sales
                              </span>
                            )}
                          </div>

                          <h4 className="text-lg font-black text-white mb-1">
                            {tier.name}
                          </h4>
                          <p
                            className={`text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r ${tier.color} mb-3`}
                          >
                            {tier.commission} Cut
                          </p>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {tier.perk}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-white/[0.08] space-y-2.5">
                          <p className="text-[11px] text-slate-400 font-mono">
                            Requirement: {tier.minSales} Books Sold
                          </p>
                          <button
                            onClick={() => {
                              setCalcCommissionRate(tierRatePercent);
                              setActiveTab("CALCULATOR");
                              showToast(
                                `Simulator set to ${tier.name} (${tier.commission})!`,
                                "info"
                              );
                            }}
                            className="w-full py-2 rounded-xl bg-white/[0.06] hover:bg-amber-400/20 border border-white/10 hover:border-amber-400/35 text-[11px] font-bold text-slate-200 hover:text-amber-200 transition"
                          >
                            Simulate at {tier.commission} →
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* ====================================================================
          DEMO / PREVIEW SANDBOX SWITCHER (ONLY SHOWN IN PLACEHOLDER MODE)
         ==================================================================== */}
      {isPlaceholderSupabase && (
        <div className="fixed bottom-4 right-4 z-50">
          {demoModeBarOpen ? (
            <div className="bg-[#0d0f1a]/95 backdrop-blur-2xl border border-amber-400/35 rounded-2xl p-2.5 shadow-2xl flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[11px] font-bold text-amber-300 px-2 flex items-center gap-1">
                <Layers size={13} /> Preview Screen:
              </span>
              {[
                { id: "DASHBOARD", label: "VIP Dashboard" },
                { id: "ENTER_CODE", label: "Enter Code" },
                { id: "SETUP_PROFILE", label: "Setup Profile" },
                { id: "UNAUTHORIZED", label: "Locked View" }
              ].map((st) => (
                <button
                  key={st.id}
                  onClick={() => {
                    setLoading(false);
                    if (st.id === "DASHBOARD" && !affiliateData) {
                      setAffiliateData(DEMO_AFFILIATE);
                      setNewUpiInput(DEMO_AFFILIATE.payment_upi);
                    }
                    setViewState(st.id);
                  }}
                  className={`px-2.5 py-1.5 rounded-xl font-bold transition ${
                    viewState === st.id
                      ? "bg-gradient-to-r from-amber-400 to-orange-500 text-black"
                      : "bg-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  {st.label}
                </button>
              ))}
              <button
                onClick={() => setDemoModeBarOpen(false)}
                className="ml-1 px-2 py-1 text-slate-400 hover:text-white"
                title="Minimize preview bar"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              onClick={() => setDemoModeBarOpen(true)}
              className="bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/35 backdrop-blur-xl text-amber-200 px-3.5 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5 transition"
            >
              <Layers size={13} /> Switch Portal View
            </button>
          )}
        </div>
      )}
    </div>
  );
}
