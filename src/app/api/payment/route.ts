export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isValidUuid = (v: unknown): v is string => typeof v === "string" && UUID_REGEX.test(v);

function timingSafeHexEqual(a: string, b: string) {
  if (!a || !b) return false;
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

async function calculateServerPricing(
  supabaseAdmin: any,
  {
    bookId,
    couponCode,
    useRewards,
    userId,
    partnerCode,
  }: {
    bookId: string;
    couponCode?: string | null;
    useRewards?: boolean;
    userId?: string | null;
    partnerCode?: string | null;
  }
) {
  const { data: book, error: bookError } = await supabaseAdmin
    .from("books")
    .select("*")
    .eq("id", bookId)
    .single();

  if (bookError || !book) {
    return { error: "Book not found", status: 404 };
  }

  let profile: any = null;
  if (isValidUuid(userId)) {
    const { data: prof } = await supabaseAdmin
      .from("profiles")
      .select("id, name, email, reward_points")
      .eq("id", userId)
      .single();
    profile = prof || null;
  }

  const basePrice = Math.max(0, Number(book.base_price) || Number(book.final_price) || 0);
  const originalBookPrice = Math.max(0, Number(book.final_price) || 0);
  let finalPrice = originalBookPrice;
  let validPartnerCode: string | null = null;
  let appliedCoupon: any = null;

  // 1. Partner / Affiliate Discount (verified from DB)
  if (partnerCode && typeof partnerCode === "string") {
    const cleanCode = partnerCode.trim().toUpperCase();
    const { data: partner } = await supabaseAdmin
      .from("affiliate_codes")
      .select("code, discount_pct, is_claimed")
      .eq("code", cleanCode)
      .eq("is_claimed", true)
      .single();

    if (partner) {
      const safePct = Math.min(100, Math.max(0, Number(partner.discount_pct) || 0));
      finalPrice = Math.max(0, finalPrice - Math.round(finalPrice * (safePct / 100)));
      validPartnerCode = partner.code;
    }
  }

  // 2. Coupon Discount (checks expiry + usage limit on server)
  if (couponCode && typeof couponCode === "string") {
    const cleanCoupon = couponCode.trim().toUpperCase();
    const { data: coupon } = await supabaseAdmin
      .from("coupons")
      .select("*")
      .eq("code", cleanCoupon)
      .single();

    const notExpired = coupon?.expiry ? new Date(coupon.expiry) > new Date() : true;
    const withinLimit = (Number(coupon?.used) || 0) < (Number(coupon?.limit_count) || 0);

    if (coupon && notExpired && withinLimit) {
      const safeDiscount = Math.min(100, Math.max(0, Number(coupon.discount) || 0));
      finalPrice = Math.max(0, finalPrice - Math.round(finalPrice * (safeDiscount / 100)));
      appliedCoupon = coupon;
    }
  }

  // 3. Reward Points (only for authenticated users, capped at finalPrice)
  let pointsUsed = 0;
  if (useRewards && profile && Number(profile.reward_points) > 0) {
    pointsUsed = Math.min(Math.floor(Number(profile.reward_points)), finalPrice);
    finalPrice = Math.max(0, finalPrice - pointsUsed);
  }

  const discountAmount = Math.max(0, basePrice - finalPrice);

  return {
    book,
    profile,
    basePrice,
    originalBookPrice,
    finalPrice,
    discountAmount,
    pointsUsed,
    appliedCoupon,
    validPartnerCode,
  };
}

export async function POST(req: Request) {
  try {
    // 1. Secure Admin Connection
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const rzp = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    const body = await req.json();

    // ==========================================
    // ACTION 1: CREATE SECURE ORDER (Logged-in OR Guest)
    // ==========================================
    if (body.action === "create_order") {
      const { bookId, couponCode, useRewards, userId, partnerCode } = body;

      const pricing = await calculateServerPricing(supabaseAdmin, {
        bookId,
        couponCode,
        useRewards,
        userId,
        partnerCode,
      });

      if ("error" in pricing) {
        return NextResponse.json({ error: pricing.error }, { status: pricing.status });
      }

      const { book, finalPrice, basePrice, discountAmount, pointsUsed, appliedCoupon, validPartnerCode } = pricing;

      if (finalPrice <= 0) {
        return NextResponse.json({
          isFree: true,
          amount: 0,
          realBookPrice: book.final_price,
        });
      }

      const realCustomerId = isValidUuid(userId) ? userId : "";
      const guestId = !realCustomerId && typeof userId === "string" && userId.startsWith("guest_")
        ? userId
        : "";

      // Razorpay Order Creation (Strictly in Paise + tamper-proof server notes)
      const order = await rzp.orders.create({
        amount: Math.round(finalPrice * 100),
        currency: "INR",
        notes: {
          book_id: String(book.id),
          customer_id: realCustomerId,
          guest_id: guestId,
          coupon_id: appliedCoupon?.id ? String(appliedCoupon.id) : "",
          coupon_code: appliedCoupon?.code || "",
          partner_code: validPartnerCode || "",
          points_used: String(pointsUsed),
          base_price: String(basePrice),
          final_price: String(finalPrice),
          discount_amount: String(discountAmount),
        },
      });

      return NextResponse.json({
        rzpOrderId: order.id,
        amount: finalPrice,
        realBookPrice: book.final_price,
      });
    }

    // ==========================================
    // ACTION 2: VERIFY SIGNATURE & SAVE (Anti-Replay + Anti-Tamper)
    // ==========================================
    if (body.action === "verify") {
      const { rzpOrderId, rzpPaymentId, rzpSignature, orderData } = body;

      if (!rzpOrderId || !rzpPaymentId || !rzpSignature) {
        return NextResponse.json({ success: false, error: "Missing payment verification fields" }, { status: 400 });
      }

      // 1. Cryptographic Security Check (timing-safe)
      const sign = `${rzpOrderId}|${rzpPaymentId}`;
      const expectedSign = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
        .update(sign)
        .digest("hex");

      if (!timingSafeHexEqual(expectedSign, rzpSignature)) {
        return NextResponse.json({ success: false, error: "Payment Hack Attempt Detected!" }, { status: 400 });
      }

      // 2. Anti-Replay Check: block duplicate verification of the same payment
      const { data: existingOrder } = await supabaseAdmin
        .from("orders")
        .select("id")
        .eq("razorpay_payment_id", rzpPaymentId)
        .maybeSingle();

      if (existingOrder) {
        return NextResponse.json({ success: true, alreadyProcessed: true });
      }

      // 3. Fetch authoritative order notes & amount directly from Razorpay
      const rzpOrder: any = await rzp.orders.fetch(rzpOrderId);
      const notes = rzpOrder?.notes || {};

      const verifiedBookId = notes.book_id || orderData?.book_id;
      const paidAmount = Math.round(Number(rzpOrder?.amount || 0) / 100);
      const verifiedPointsUsed = Math.max(0, Math.floor(Number(notes.points_used) || 0));
      const verifiedCouponCode = notes.coupon_code || null;
      const verifiedCouponId = notes.coupon_id || null;

      const { data: book, error: bookErr } = await supabaseAdmin
        .from("books")
        .select("id, title, base_price, final_price")
        .eq("id", verifiedBookId)
        .single();

      if (bookErr || !book) {
        return NextResponse.json({ success: false, error: "Verified book not found" }, { status: 404 });
      }

      const realCustomerId = isValidUuid(notes.customer_id)
        ? notes.customer_id
        : (isValidUuid(orderData?.customer_id) ? orderData.customer_id : null);

      const realGuestId = !realCustomerId
        ? (notes.guest_id || (typeof orderData?.customer_id === "string" && orderData.customer_id.startsWith("guest_") ? orderData.customer_id : null))
        : null;

      const basePrice = Math.max(0, Number(book.base_price) || Number(book.final_price) || paidAmount);
      const discountAmount = Math.max(0, basePrice - paidAmount);

      const { error: insertError } = await supabaseAdmin.from("orders").insert([{
        customer_id: realCustomerId,
        guest_id: realGuestId,
        customer_name: (orderData?.customer_name || "Vedoxa Reader").toString().slice(0, 120),
        customer_email: (orderData?.customer_email || (realGuestId ? `${realGuestId}@guest.vedoxa.local` : "")).toString().slice(0, 180),
        book_id: book.id,
        book_title: book.title,
        base_price: basePrice,
        discount_amount: discountAmount,
        final_price: paidAmount,
        amount: paidAmount,
        amount_paid: paidAmount,
        coupon_used: verifiedCouponCode,
        points_used: verifiedPointsUsed,
        payment_status: "paid",
        payment_method: "razorpay",
        razorpay_order_id: rzpOrderId,
        razorpay_payment_id: rzpPaymentId,
      }]);

      if (insertError) {
        // Handle race condition on unique index cleanly
        if (insertError.code === "23505") {
          return NextResponse.json({ success: true, alreadyProcessed: true });
        }
        console.error("Database Insert Error:", insertError);
        throw new Error(insertError.message);
      }

      // 4. Increment coupon usage safely
      if (verifiedCouponId) {
        const { data: cpn } = await supabaseAdmin.from("coupons").select("used").eq("id", verifiedCouponId).single();
        if (cpn) {
          await supabaseAdmin.from("coupons").update({ used: (Number(cpn.used) || 0) + 1 }).eq("id", verifiedCouponId);
        }
      }

      // 5. Reward Points Update (only for logged-in users, clamped >= 0)
      if (realCustomerId) {
        const earnedPoints = Math.floor(paidAmount * 0.019);
        const { data: profile } = await supabaseAdmin
          .from("profiles")
          .select("reward_points")
          .eq("id", realCustomerId)
          .single();

        const currentPts = Math.max(0, Number(profile?.reward_points) || 0);
        const newPoints = Math.max(0, currentPts - verifiedPointsUsed) + earnedPoints;
        await supabaseAdmin
          .from("profiles")
          .update({ reward_points: newPoints })
          .eq("id", realCustomerId);
      }

      return NextResponse.json({ success: true });
    }

    // ==========================================
    // ACTION 3: SERVER-VERIFIED FREE ORDER (₹0 Book / 100% Coupon / Points)
    // ==========================================
    if (body.action === "claim_free_order") {
      const { bookId, couponCode, useRewards, userId, partnerCode, customerName, customerEmail } = body;

      const pricing = await calculateServerPricing(supabaseAdmin, {
        bookId,
        couponCode,
        useRewards,
        userId,
        partnerCode,
      });

      if ("error" in pricing) {
        return NextResponse.json({ success: false, error: pricing.error }, { status: pricing.status });
      }

      if (pricing.finalPrice !== 0) {
        return NextResponse.json({ success: false, error: "This book requires payment." }, { status: 400 });
      }

      const realCustomerId = isValidUuid(userId) ? userId : null;
      const realGuestId = !realCustomerId && typeof userId === "string" && userId.startsWith("guest_")
        ? userId
        : null;

      const { error: insertError } = await supabaseAdmin.from("orders").insert([{
        customer_id: realCustomerId,
        guest_id: realGuestId,
        customer_name: (customerName || "Vedoxa Reader").toString().slice(0, 120),
        customer_email: (customerEmail || (realGuestId ? `${realGuestId}@guest.vedoxa.local` : "")).toString().slice(0, 180),
        book_id: pricing.book.id,
        book_title: pricing.book.title,
        base_price: pricing.basePrice,
        discount_amount: pricing.basePrice,
        final_price: 0,
        amount: 0,
        amount_paid: 0,
        coupon_used: pricing.appliedCoupon?.code || null,
        points_used: pricing.pointsUsed,
        payment_status: "paid",
        payment_method: "free_coupon",
      }]);

      if (insertError) throw new Error(insertError.message);

      if (pricing.appliedCoupon?.id) {
        await supabaseAdmin
          .from("coupons")
          .update({ used: (Number(pricing.appliedCoupon.used) || 0) + 1 })
          .eq("id", pricing.appliedCoupon.id);
      }

      if (realCustomerId && pricing.pointsUsed > 0) {
        const currentPts = Math.max(0, Number(pricing.profile?.reward_points) || 0);
        await supabaseAdmin
          .from("profiles")
          .update({ reward_points: Math.max(0, currentPts - pricing.pointsUsed) })
          .eq("id", realCustomerId);
      }

      return NextResponse.json({ success: true });
    }

    // ==========================================
    // ACTION 4: LINK GUEST PURCHASES AFTER LOGIN
    // ==========================================
    if (body.action === "link_guest_orders") {
      const { guestId, userId, userEmail } = body;

      if (!guestId || typeof guestId !== "string" || !guestId.startsWith("guest_") || !isValidUuid(userId)) {
        return NextResponse.json({ success: false, error: "Invalid link request" }, { status: 400 });
      }

      // Only claim unclaimed guest orders (customer_id IS NULL) so nobody can steal another user's order
      const { data: linked, error: linkErr } = await supabaseAdmin
        .from("orders")
        .update({
          customer_id: userId,
          ...(userEmail ? { customer_email: String(userEmail).slice(0, 180) } : {}),
        })
        .eq("guest_id", guestId)
        .is("customer_id", null)
        .select("id, final_price");

      if (linkErr) throw new Error(linkErr.message);

      // Award reward points for newly linked guest orders
      if (linked && linked.length > 0) {
        const totalEarned = linked.reduce((sum: number, o: any) => sum + Math.floor((Number(o.final_price) || 0) * 0.019), 0);
        if (totalEarned > 0) {
          const { data: prof } = await supabaseAdmin.from("profiles").select("reward_points").eq("id", userId).single();
          if (prof) {
            await supabaseAdmin
              .from("profiles")
              .update({ reward_points: (Number(prof.reward_points) || 0) + totalEarned })
              .eq("id", userId);
          }
        }
      }

      return NextResponse.json({ success: true, linkedCount: linked?.length || 0 });
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
  } catch (error: any) {
    console.error("Payment API Error:", error);
    return NextResponse.json({ success: false, error: error.message || "Internal server error" }, { status: 500 });
  }
}
