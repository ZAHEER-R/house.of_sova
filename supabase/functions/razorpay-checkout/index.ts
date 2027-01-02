import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

type RazorpayWebhookPayload = {
  event?: string;
  payload?: {
    payment?: {
      entity?: {
        order_id?: string;
        id?: string;
        amount?: number;
        currency?: string;
        fee?: number;
        tax?: number;
        qr_code_id?: string;
      };
    };
    qr_code?: {
      entity?: {
        id?: string;
      };
    };
    refund?: {
      entity?: {
        id?: string;
        payment_id?: string;
      };
    };
  };
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-razorpay-signature, x-razorpay-event-id",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const hmacHex = async (secret: string, message: string) => {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
};

const safeEqual = (left: string, right: string) => {
  if (left.length !== right.length) return false;
  let result = 0;
  for (let index = 0; index < left.length; index += 1) {
    result |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return result === 0;
};

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return jsonResponse({ error: "Method not allowed" }, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const razorpayKeyId = Deno.env.get("RAZORPAY_KEY_ID");
  const razorpayKeySecret = Deno.env.get("RAZORPAY_KEY_SECRET");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    console.error("Supabase server configuration is incomplete.");
    return jsonResponse({ error: "Checkout service is not configured." }, 503);
  }

  const service = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const webhookSignature = request.headers.get("x-razorpay-signature");
  if (webhookSignature) {
    const webhookSecret = Deno.env.get("RAZORPAY_WEBHOOK_SECRET");
    const receivedSignature = webhookSignature;
    const rawBody = await request.text();
    if (!webhookSecret || !receivedSignature) {
      console.error("Razorpay webhook secret or signature is missing.");
      return jsonResponse({ error: "Webhook verification is not configured." }, 503);
    }
    const expectedSignature = await hmacHex(webhookSecret, rawBody);
    if (!safeEqual(expectedSignature, receivedSignature)) {
      return jsonResponse({ error: "Invalid webhook signature." }, 401);
    }
    let payload: RazorpayWebhookPayload;
    try {
      payload = JSON.parse(rawBody) as RazorpayWebhookPayload;
    } catch {
      return jsonResponse({ error: "Invalid webhook body." }, 400);
    }
    const webhookEvent = payload.event;
    if (webhookEvent === "payment.captured" || webhookEvent === "qr_code.credited") {
      if (!razorpayKeyId || !razorpayKeySecret) {
        console.error("Razorpay server credentials are missing for captured-payment handling.");
        return jsonResponse({ error: "Payment event handling is not configured." }, 503);
      }
      const entity = payload.payload?.payment?.entity;
      const qrCodeId = payload.payload?.qr_code?.entity?.id || entity?.qr_code_id;
      if (!entity?.id) return jsonResponse({ error: "Incomplete payment event." }, 400);
      if (!entity.order_id && !qrCodeId) return jsonResponse({ received: true });
      const { data: payment, error: paymentError } = await (entity.order_id
        ? service.from("payments").select("id,order_id,amount").eq("provider_order_id", entity.order_id).maybeSingle()
        : service.from("payments").select("id,order_id,amount").eq("provider_qr_code_id", qrCodeId).maybeSingle());
      if (paymentError) {
        console.error("Could not look up the webhook payment.", paymentError);
        return jsonResponse({ error: "Payment record lookup failed." }, 500);
      }
      if (!payment) return jsonResponse({ received: true });
      if (Math.round(Number(payment.amount) * 100) !== entity.amount || entity.currency !== "INR") {
        return jsonResponse({ error: "Payment does not match the order." }, 400);
      }
      const { data: completed, error } = await service.rpc("complete_checkout_payment", {
        p_order_id: payment.order_id,
        p_provider_payment_id: entity.id,
        p_gateway_fee: Number(entity.fee || 0) / 100,
        p_gateway_tax: Number(entity.tax || 0) / 100,
      });
      if (error || completed !== true) {
        console.error("Could not finalize the captured payment.", error);
        const { data: refundRecord, error: refundRecordError } = await service.from("refunds").insert({
          order_id: payment.order_id,
          payment_id: payment.id,
          amount: Number(payment.amount),
          reason: "Automatic refund: verified payment could not be finalized",
          status: "requested",
        }).select("id").single();
        if (refundRecordError) {
          console.error("Could not record the webhook-triggered refund.", refundRecordError);
          return jsonResponse({ error: "Payment captured; refund recording requires support." }, 500);
        }
        const authorization = `Basic ${btoa(`${razorpayKeyId}:${razorpayKeySecret}`)}`;
        const refundResponse = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(entity.id)}/refund`, {
          method: "POST",
          headers: { Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ amount: Math.round(Number(payment.amount) * 100), notes: { sova_order_id: payment.order_id } }),
        });
        const refundResult = await refundResponse.json();
        if (!refundResponse.ok || !refundResult.id) {
          const { error: markRefundError } = await service.from("refunds").update({ status: "failed" }).eq("id", refundRecord.id);
          if (markRefundError) console.error("Could not mark failed webhook refund.", markRefundError);
          console.error("Webhook-triggered Razorpay refund failed.", refundResult);
          return jsonResponse({ error: "Payment captured; refund failed and requires support." }, 500);
        }
        const refundProcessed = refundResult.status === "processed";
        const updates = await Promise.all([
          service.from("refunds").update({
            provider_refund_id: refundResult.id,
            status: refundProcessed ? "processed" : "requested",
          }).eq("id", refundRecord.id),
          service.from("payments").update({
            status: refundProcessed ? "refunded" : "captured",
            provider_payment_id: entity.id,
            signature_verified: true,
          }).eq("id", payment.id),
          service.from("orders").update({
            status: "Failed",
            payment_status: refundProcessed ? "Refunded" : "Refund Pending",
            refund_total: refundProcessed ? Number(payment.amount) : 0,
            updated_at: new Date().toISOString(),
          }).eq("id", payment.order_id),
        ]);
        const updateError = updates.find((result) => result.error)?.error;
        if (updateError) {
          console.error("Could not persist webhook refund details.", updateError);
          return jsonResponse({ error: "Refund submitted; order records require support." }, 500);
        }
      }
    } else if (webhookEvent === "payment.failed") {
      const entity = payload.payload?.payment?.entity;
      if (entity?.order_id) {
        const { data: payment, error } = await service
          .from("payments")
          .select("order_id")
          .eq("provider_order_id", entity.order_id)
          .maybeSingle();
        if (error) {
          console.error("Could not look up the failed webhook payment.", error);
          return jsonResponse({ error: "Payment record lookup failed." }, 500);
        }
        if (payment) {
          const { error: releaseError } = await service.rpc("release_pending_checkout_order", {
            p_order_id: payment.order_id,
            p_payment_status: "Failed",
          });
          if (releaseError) {
            console.error("Could not release stock for a failed payment.", releaseError);
            return jsonResponse({ error: "Could not finalize the failed payment." }, 500);
          }
        }
      }
    } else if (webhookEvent === "refund.processed") {
        const entity = payload.payload?.refund?.entity;
        if (!entity?.id) return jsonResponse({ error: "Incomplete refund event." }, 400);
        const { data: refund, error: refundLookupError } = await service.from("refunds")
          .select("id,order_id,payment_id,amount")
          .eq("provider_refund_id", entity.id)
          .maybeSingle();
        if (refundLookupError) {
          console.error("Could not look up the webhook refund.", refundLookupError);
          return jsonResponse({ error: "Refund record lookup failed." }, 500);
        }
        if (!refund) return jsonResponse({ received: true });
        const { error: refundStatusError } = await service.from("refunds").update({ status: "processed" }).eq("id", refund.id);
        if (refundStatusError) {
          console.error("Could not update the completed webhook refund.", refundStatusError);
          return jsonResponse({ error: "Could not update refund status." }, 500);
        }
        const { data: payment, error: paymentLookupError } = await service.from("payments")
          .select("id,amount")
          .eq("id", refund.payment_id)
          .maybeSingle();
        if (paymentLookupError || !payment) {
          console.error("Could not find payment for completed webhook refund.", paymentLookupError);
          return jsonResponse({ error: "Payment record lookup failed." }, 500);
        }
        const { data: refunds, error: refundsError } = await service.from("refunds")
          .select("amount")
          .eq("payment_id", payment.id)
          .eq("status", "processed");
        if (refundsError) {
          console.error("Could not total completed refunds.", refundsError);
          return jsonResponse({ error: "Could not calculate refund total." }, 500);
        }
        const refundTotal = (refunds || []).reduce((total, item) => total + Number(item.amount), 0);
        const fullyRefunded = refundTotal >= Number(payment.amount);
        const updates = await Promise.all([
          service.from("payments").update({ status: fullyRefunded ? "refunded" : "partially_refunded" }).eq("id", payment.id),
          service.from("orders").update({
            payment_status: fullyRefunded ? "Refunded" : "Partially refunded",
            refund_total: refundTotal,
            ...(fullyRefunded ? { status: "Refunded" } : {}),
            updated_at: new Date().toISOString(),
          }).eq("id", refund.order_id),
        ]);
        const updateError = updates.find((result) => result.error)?.error;
        if (updateError) {
          console.error("Could not update order after completed refund.", updateError);
          return jsonResponse({ error: "Refund processed; order records require support." }, 500);
        }
      }
    return jsonResponse({ received: true });
  }

  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return jsonResponse({ error: "Sign in to place an order." }, 401);
  const userClient = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  const { data: userResult, error: userError } = await userClient.auth.getUser(token);
  if (userError || !userResult.user) return jsonResponse({ error: "Your session has expired. Sign in again." }, 401);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }
  if (!razorpayKeyId || !razorpayKeySecret) {
    console.error("Razorpay server credentials are not configured.");
    return jsonResponse({ error: "Online payment is not configured yet." }, 503);
  }

  if (body.action === "cancel-upi-qr" || body.action === "expire-upi-qr") {
    const orderId = typeof body.orderId === "string" ? body.orderId : "";
    if (!orderId) return jsonResponse({ error: "An order ID is required." }, 400);
    const { data: order, error: orderError } = await service.from("orders")
      .select("id,payment_status")
      .eq("id", orderId)
      .eq("user_id", userResult.user.id)
      .maybeSingle();
    if (orderError || !order) {
      if (orderError) console.error("Could not load UPI QR order for cancellation.", orderError);
      return jsonResponse({ error: "Order not found for this account." }, 404);
    }
    if (order.payment_status !== "Pending") {
      return jsonResponse({ orderId, paid: order.payment_status === "Paid", status: order.payment_status });
    }
    const { data: payment, error: paymentError } = await service.from("payments")
      .select("provider_qr_code_id")
      .eq("order_id", orderId)
      .maybeSingle();
    if (paymentError || !payment?.provider_qr_code_id) {
      if (paymentError) console.error("Could not load the UPI QR payment record.", paymentError);
      return jsonResponse({ error: "Payment QR record was not found." }, 404);
    }
    const authorization = `Basic ${btoa(`${razorpayKeyId}:${razorpayKeySecret}`)}`;
    let qrIsClosed = false;
    let closeStatus: number | null = null;
    try {
      const closeResponse = await fetch(
        `https://api.razorpay.com/v1/payments/qr_codes/${encodeURIComponent(payment.provider_qr_code_id)}/close`,
        { method: "POST", headers: { Authorization: authorization } },
      );
      closeStatus = closeResponse.status;
      qrIsClosed = closeResponse.ok;
      if (!qrIsClosed) {
        const qrResponse = await fetch(
          `https://api.razorpay.com/v1/payments/qr_codes/${encodeURIComponent(payment.provider_qr_code_id)}`,
          { headers: { Authorization: authorization } },
        );
        if (qrResponse.ok) {
          const qrDetails = await qrResponse.json();
          qrIsClosed = ["closed", "expired"].includes(String(qrDetails.status || "").toLowerCase());
        }
      }
    } catch (error) {
      console.error("Razorpay QR close request failed.", error);
    }
    if (!qrIsClosed) {
      const { data: latestOrder, error: latestOrderError } = await service.from("orders")
        .select("id,payment_status")
        .eq("id", orderId)
        .eq("user_id", userResult.user.id)
        .maybeSingle();
      if (latestOrderError) {
        console.error("Could not recheck UPI QR order after close failure.", latestOrderError);
        return jsonResponse({ error: "Could not confirm payment cancellation." }, 500);
      }
      if (latestOrder && latestOrder.payment_status !== "Pending") {
        return jsonResponse({
          orderId,
          paid: latestOrder.payment_status === "Paid",
          status: latestOrder.payment_status,
        });
      }
      console.error("Razorpay could not close the UPI QR code.", closeStatus);
      return jsonResponse({ error: "Could not close the payment QR. Please retry cancellation." }, 502);
    }
    const paymentStatus = body.action === "expire-upi-qr" ? "Expired" : "Failed";
    const { data: released, error: releaseError } = await service.rpc("release_pending_checkout_order", {
      p_order_id: orderId,
      p_payment_status: paymentStatus,
    });
    if (releaseError) {
      console.error("Could not record UPI QR cancellation.", releaseError);
      return jsonResponse({ error: "QR was closed, but the order status could not be updated." }, 500);
    }
    if (released === true) return jsonResponse({ orderId, paid: false, status: paymentStatus });

    const { data: latestOrder, error: latestOrderError } = await service.from("orders")
      .select("id,payment_status")
      .eq("id", orderId)
      .eq("user_id", userResult.user.id)
      .maybeSingle();
    if (latestOrderError || !latestOrder) {
      if (latestOrderError) console.error("Could not check final UPI QR order status.", latestOrderError);
      return jsonResponse({ error: "Could not confirm the final order status." }, 500);
    }
    return jsonResponse({
      orderId,
      paid: latestOrder.payment_status === "Paid",
      status: latestOrder.payment_status,
    });
  }

  if (body.action === "check-upi-qr") {
    const orderId = typeof body.orderId === "string" ? body.orderId : "";
    if (!orderId) return jsonResponse({ error: "An order ID is required." }, 400);
    const { data: order, error } = await service.from("orders")
      .select("id,payment_status")
      .eq("id", orderId)
      .eq("user_id", userResult.user.id)
      .maybeSingle();
    if (error || !order) {
      if (error) console.error("Could not check UPI QR order status.", error);
      return jsonResponse({ error: "Order not found for this account." }, 404);
    }
    return jsonResponse({
      orderId,
      paid: order.payment_status === "Paid",
      status: order.payment_status,
    });
  }

  if (body.action === "create-order" || body.action === "create-upi-qr") {
    const shippingFeePaise = Number(Deno.env.get("SOVA_SHIPPING_FEE_PAISE"));
    const freeShippingThresholdPaise = Number(Deno.env.get("SOVA_FREE_SHIPPING_THRESHOLD_PAISE") || "199900");
    if (!Number.isInteger(shippingFeePaise) || shippingFeePaise < 0 ||
      !Number.isInteger(freeShippingThresholdPaise) || freeShippingThresholdPaise < 0) {
      console.error("Shipping amount configuration is invalid.");
      return jsonResponse({ error: "Checkout shipping configuration is invalid." }, 503);
    }
    if (typeof body.addressId !== "string" || !Array.isArray(body.lines)) {
      return jsonResponse({ error: "A delivery address and cart items are required." }, 400);
    }
    const lines = body.lines.map((line: { product_id?: unknown; quantity?: unknown; variant_id?: unknown }) => ({
      product_id: typeof line.product_id === "string" ? line.product_id : "",
      quantity: Number(line.quantity),
      variant_id: typeof line.variant_id === "string" ? line.variant_id : null,
    }));
    if (lines.some((line) => !line.product_id || !Number.isInteger(line.quantity))) {
      return jsonResponse({ error: "One or more cart items are invalid." }, 400);
    }
    const { data: created, error: createError } = await service.rpc("create_pending_checkout_order", {
      p_user_id: userResult.user.id,
      p_address_id: body.addressId,
      p_lines: lines,
      p_coupon_code: typeof body.couponCode === "string" ? body.couponCode : null,
      p_shipping_fee: shippingFeePaise / 100,
      p_free_shipping_threshold: freeShippingThresholdPaise / 100,
    });
    if (createError || !created?.order_id || !Number.isFinite(Number(created.amount))) {
      console.error("Could not create the pending checkout order.", createError);
      return jsonResponse({ error: createError?.message || "Could not create the order." }, 400);
    }
    const amountPaise = Math.round(Number(created.amount) * 100);
    if (amountPaise < 100) {
      const { error: releaseError } = await service.rpc("release_pending_checkout_order", {
        p_order_id: created.order_id,
        p_payment_status: "Failed",
      });
      if (releaseError) {
        console.error("Could not release stock for an order below the Razorpay minimum.", releaseError);
        return jsonResponse({ error: "Could not prepare the order for payment." }, 500);
      }
      return jsonResponse({
        error: body.action === "create-upi-qr"
          ? "Razorpay UPI QR requires an order total of at least ₹1."
          : "Razorpay requires an order total of at least ₹1.",
      }, 400);
    }
    const authorization = `Basic ${btoa(`${razorpayKeyId}:${razorpayKeySecret}`)}`;
    let providerOrder: { id: string; amount: number; currency: string } | null = null;
    let providerQr: { id: string; image_url?: string; short_url?: string } | null = null;
    let razorpayFailureStatus = 500;
    try {
      const isQr = body.action === "create-upi-qr";
      const response = await fetch(isQr
        ? "https://api.razorpay.com/v1/payments/qr_codes"
        : "https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify(isQr
          ? {
            type: "upi_qr",
            name: `Sova order ${created.order_id}`.slice(0, 40),
            usage: "single_use",
            fixed_amount: true,
            payment_amount: amountPaise,
            close_by: Math.floor(Date.now() / 1000) + 1080,
            notes: { sova_order_id: created.order_id, customer_id: userResult.user.id },
          }
          : {
            amount: amountPaise,
            currency: "INR",
            receipt: created.order_id,
            notes: { sova_order_id: created.order_id, customer_id: userResult.user.id },
          }),
      });
      const result = await response.json();
      if (!response.ok) {
        razorpayFailureStatus = response.status === 401 ? 401 : 500;
        throw new Error(result.error?.description || "Razorpay order creation failed.");
      }
      if (!result.id) throw new Error("Razorpay returned no payment order.");
      if (isQr) providerQr = result;
      else providerOrder = result;
    } catch (error) {
      const { error: releaseError } = await service.rpc("release_pending_checkout_order", {
        p_order_id: created.order_id,
        p_payment_status: "Failed",
      });
      if (releaseError) console.error("Could not release stock after Razorpay order failure.", releaseError);
      console.error("Razorpay order creation failed.", error);
      return jsonResponse({
        error: razorpayFailureStatus === 401
          ? "Razorpay rejected the server credentials. Please contact support."
          : "Could not start payment. Please try again.",
      }, razorpayFailureStatus);
    }
    const { error: paymentError } = await service.from("payments").insert({
      order_id: created.order_id,
      provider: "razorpay",
      provider_order_id: providerOrder?.id || null,
      provider_qr_code_id: providerQr?.id || null,
      amount: Number(created.amount),
      currency: "INR",
      status: "created",
    });
    if (paymentError) {
      if (providerQr?.id) {
        const closeResponse = await fetch(`https://api.razorpay.com/v1/payments/qr_codes/${encodeURIComponent(providerQr.id)}/close`, {
          method: "POST",
          headers: { Authorization: authorization },
        });
        if (!closeResponse.ok) console.error("Could not close the unrecorded Razorpay QR code.", await closeResponse.text());
      }
      const { error: releaseError } = await service.rpc("release_pending_checkout_order", {
        p_order_id: created.order_id,
        p_payment_status: "Failed",
      });
      if (releaseError) console.error("Could not release stock after payment record failure.", releaseError);
      console.error("Could not persist Razorpay order details.", paymentError);
      return jsonResponse({ error: "Could not prepare payment. Please try again." }, 500);
    }
    if (providerQr) {
      return jsonResponse({
        orderId: created.order_id,
        amount: Number(created.amount),
        currency: "INR",
        qrCodeId: providerQr.id,
        imageUrl: providerQr.image_url,
        shortUrl: providerQr.short_url,
      });
    }
    if (!providerOrder) return jsonResponse({ error: "Razorpay returned no payment order." }, 502);
    return jsonResponse({
      orderId: created.order_id,
      providerOrderId: providerOrder.id,
      keyId: razorpayKeyId,
      amount: providerOrder.amount,
      currency: providerOrder.currency,
    });
  }

  if (body.action === "verify-payment") {
    const orderId = typeof body.orderId === "string" ? body.orderId : "";
    const providerOrderId = typeof body.providerOrderId === "string" ? body.providerOrderId : "";
    const providerPaymentId = typeof body.providerPaymentId === "string" ? body.providerPaymentId : "";
    const signature = typeof body.signature === "string" ? body.signature : "";
    if (!orderId || !providerOrderId || !providerPaymentId || !signature) {
      return jsonResponse({ error: "Payment verification details are incomplete." }, 400);
    }
    const expectedSignature = await hmacHex(razorpayKeySecret, `${providerOrderId}|${providerPaymentId}`);
    if (!safeEqual(expectedSignature, signature)) return jsonResponse({ error: "Payment signature is invalid." }, 400);

    const { data: payment, error: paymentError } = await service
      .from("payments")
      .select("id,order_id,amount,currency,status")
      .eq("order_id", orderId)
      .eq("provider_order_id", providerOrderId)
      .maybeSingle();
    if (paymentError || !payment || payment.order_id !== orderId) {
      console.error("Could not verify the local payment record.", paymentError);
      return jsonResponse({ error: "Payment record not found for this order." }, 404);
    }
    const { data: ownedOrder, error: ownershipError } = await service
      .from("orders")
      .select("id,payment_status")
      .eq("id", orderId)
      .eq("user_id", userResult.user.id)
      .maybeSingle();
    if (ownershipError || !ownedOrder) {
      if (ownershipError) console.error("Could not verify checkout order ownership.", ownershipError);
      return jsonResponse({ error: "Order not found for this account." }, 404);
    }
    if (ownedOrder.payment_status === "Paid") return jsonResponse({ success: true, orderId });
    if (ownedOrder.payment_status !== "Pending") {
      return jsonResponse({ error: "This order is no longer awaiting payment." }, 409);
    }
    const authorization = `Basic ${btoa(`${razorpayKeyId}:${razorpayKeySecret}`)}`;
    const response = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(providerPaymentId)}`, {
      headers: { Authorization: authorization },
    });
    let gatewayPayment = await response.json();
    if (!response.ok || gatewayPayment.order_id !== providerOrderId ||
      gatewayPayment.amount !== Math.round(Number(payment.amount) * 100) ||
      gatewayPayment.currency !== payment.currency ||
      !["authorized", "captured"].includes(gatewayPayment.status)) {
      return jsonResponse({ error: "Razorpay payment details do not match this order." }, 400);
    }
    if (gatewayPayment.status === "authorized") {
      const captureResponse = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(providerPaymentId)}/capture`, {
        method: "POST",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ amount: gatewayPayment.amount, currency: gatewayPayment.currency }),
      });
      if (!captureResponse.ok) {
        console.error("Razorpay did not capture the authorized payment.", await captureResponse.text());
        return jsonResponse({ error: "Payment authorization succeeded but capture failed. Contact support before retrying." }, 502);
      }
      gatewayPayment = await captureResponse.json();
    }
    const { data: completed, error: completionError } = await service.rpc("complete_checkout_payment", {
      p_order_id: orderId,
      p_provider_payment_id: providerPaymentId,
      p_gateway_fee: Number(gatewayPayment.fee || 0) / 100,
      p_gateway_tax: Number(gatewayPayment.tax || 0) / 100,
    });
    if (completionError || completed !== true) {
      console.error("Could not finalize a verified Razorpay payment.", completionError);
      const { data: refundRecord, error: refundRecordError } = await service.from("refunds").insert({
        order_id: orderId,
        payment_id: payment.id,
        amount: Number(payment.amount),
        reason: "Automatic refund: verified payment could not be finalized",
        status: "requested",
      }).select("id").single();
      if (refundRecordError) {
        console.error("Could not record the required payment refund.", refundRecordError);
        return jsonResponse({ error: "Payment was received but the order needs support. Contact Sova before placing another order." }, 502);
      }
      const refundResponse = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(providerPaymentId)}/refund`, {
        method: "POST",
        headers: { Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Math.round(Number(payment.amount) * 100), notes: { sova_order_id: orderId } }),
      });
      const refundResult = await refundResponse.json();
      if (!refundResponse.ok || !refundResult.id) {
        const { error: markRefundError } = await service.from("refunds").update({ status: "failed" }).eq("id", refundRecord.id);
        if (markRefundError) console.error("Could not mark failed automatic refund.", markRefundError);
        console.error("Automatic Razorpay refund failed.", refundResult);
        return jsonResponse({ error: "Payment was received but the automatic refund failed. Contact Sova support." }, 502);
      }
      const refundProcessed = refundResult.status === "processed";
      const { error: updateRefundError } = await service.from("refunds")
        .update({ provider_refund_id: refundResult.id, status: refundProcessed ? "processed" : "requested" })
        .eq("id", refundRecord.id);
      const { error: updatePaymentError } = await service.from("payments")
        .update({ status: refundProcessed ? "refunded" : "captured", provider_payment_id: providerPaymentId, signature_verified: true })
        .eq("id", payment.id);
      const { error: updateOrderError } = await service.from("orders")
        .update({
          status: "Failed",
          payment_status: refundProcessed ? "Refunded" : "Refund Pending",
          refund_total: refundProcessed ? Number(payment.amount) : 0,
          updated_at: new Date().toISOString(),
        })
        .eq("id", orderId);
      if (updateRefundError || updatePaymentError || updateOrderError) {
        console.error("Could not persist automatic refund details.", updateRefundError || updatePaymentError || updateOrderError);
        return jsonResponse({ error: "Refund was submitted but order records need support. Contact Sova support." }, 502);
      }
      return jsonResponse({
        error: refundProcessed
          ? "Payment was automatically refunded because order finalization failed."
          : "Payment was received and a refund is processing.",
        refunded: refundProcessed,
      }, 409);
    }
    return jsonResponse({ success: true, orderId });
  }
  if (body.action === "create-refund") {
    const { data: adminRole, error: adminRoleError } = await service.from("user_roles")
      .select("user_id")
      .eq("user_id", userResult.user.id)
      .eq("role", "admin")
      .maybeSingle();
    if (adminRoleError || !adminRole) {
      if (adminRoleError) console.error("Could not verify admin role for refund.", adminRoleError);
      return jsonResponse({ error: "Administrator access is required to issue a refund." }, 403);
    }
    const orderId = typeof body.orderId === "string" ? body.orderId : "";
    const amount = Number(body.amount);
    const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 500) : "";
    if (!orderId || !Number.isFinite(amount) || amount <= 0 ||
      Math.abs(amount * 100 - Math.round(amount * 100)) > 1e-7 || !reason) {
      return jsonResponse({ error: "Provide an order, a positive refund amount and a reason." }, 400);
    }
    const { data: payment, error: paymentError } = await service.from("payments")
      .select("id,provider,provider_payment_id,amount,status")
      .eq("order_id", orderId)
      .maybeSingle();
    if (payment && payment.provider !== "razorpay") {
      return jsonResponse({ error: "Provider-specific refunds for PhonePe and Paytm are not available here yet." }, 409);
    }
    if (paymentError || !payment?.provider_payment_id || !["captured", "partially_refunded"].includes(payment.status)) {
      if (paymentError) console.error("Could not load payment for refund.", paymentError);
      return jsonResponse({ error: "A captured Razorpay payment was not found for this order." }, 409);
    }
    const { data: previousRefunds, error: refundsError } = await service.from("refunds")
      .select("amount,status")
      .eq("payment_id", payment.id)
      .neq("status", "failed");
    if (refundsError) {
      console.error("Could not check prior refunds.", refundsError);
      return jsonResponse({ error: "Could not validate the remaining refundable amount." }, 500);
    }
    const reservedRefundAmount = (previousRefunds || []).reduce((total, refund) => total + Number(refund.amount), 0);
    if (amount > Number(payment.amount) - reservedRefundAmount) {
      return jsonResponse({ error: "Refund amount exceeds the remaining refundable balance." }, 400);
    }
    const { data: refund, error: createRefundError } = await service.from("refunds").insert({
      order_id: orderId,
      payment_id: payment.id,
      amount,
      reason,
      status: "requested",
      created_by: userResult.user.id,
    }).select("id").single();
    if (createRefundError) {
      console.error("Could not record refund request.", createRefundError);
      return jsonResponse({ error: "Could not record the refund request." }, 500);
    }
    const { error: auditError } = await service.from("admin_audit_logs").insert({
      actor_id: userResult.user.id,
      action: "refund_requested",
      entity_type: "refund",
      entity_id: refund.id,
      after_data: { order_id: orderId, amount, reason },
    });
    if (auditError) {
      const { error: markRefundError } = await service.from("refunds").update({ status: "failed" }).eq("id", refund.id);
      if (markRefundError) console.error("Could not mark unaudited refund request failed.", markRefundError);
      console.error("Could not audit admin refund request.", auditError);
      return jsonResponse({ error: "Could not record the refund audit entry." }, 500);
    }
    const refundResponse = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(payment.provider_payment_id)}/refund`, {
      method: "POST",
      headers: { Authorization: `Basic ${btoa(`${razorpayKeyId}:${razorpayKeySecret}`)}`, "Content-Type": "application/json" },
      body: JSON.stringify({ amount: Math.round(amount * 100), notes: { sova_order_id: orderId, reason } }),
    });
    const refundResult = await refundResponse.json();
    if (!refundResponse.ok || !refundResult.id) {
      const { error: markRefundError } = await service.from("refunds").update({ status: "failed" }).eq("id", refund.id);
      if (markRefundError) console.error("Could not mark failed admin refund.", markRefundError);
      console.error("Razorpay refund request failed.", refundResult);
      return jsonResponse({ error: "Razorpay could not process this refund." }, 502);
    }
    const refundProcessed = refundResult.status === "processed";
    const { error: saveRefundError } = await service.from("refunds")
      .update({ provider_refund_id: refundResult.id, status: refundProcessed ? "processed" : "requested" })
      .eq("id", refund.id);
    if (saveRefundError) {
      console.error("Could not persist Razorpay refund details.", saveRefundError);
      return jsonResponse({ error: "Razorpay accepted the refund but its record needs support." }, 502);
    }
    if (refundProcessed) {
      const { data: completedRefunds, error: completedRefundsError } = await service.from("refunds")
        .select("amount")
        .eq("payment_id", payment.id)
        .eq("status", "processed");
      if (completedRefundsError) {
        console.error("Could not total processed admin refunds.", completedRefundsError);
        return jsonResponse({ error: "Refund processed; order totals need support." }, 502);
      }
      const refundTotal = (completedRefunds || []).reduce((total, item) => total + Number(item.amount), 0);
      const fullyRefunded = refundTotal >= Number(payment.amount);
      const updates = await Promise.all([
        service.from("payments").update({ status: fullyRefunded ? "refunded" : "partially_refunded" }).eq("id", payment.id),
        service.from("orders").update({
          payment_status: fullyRefunded ? "Refunded" : "Partially refunded",
          refund_total: refundTotal,
          ...(fullyRefunded ? { status: "Refunded" } : {}),
          updated_at: new Date().toISOString(),
        }).eq("id", orderId),
      ]);
      const updateError = updates.find((result) => result.error)?.error;
      if (updateError) {
        console.error("Could not update order after admin refund.", updateError);
        return jsonResponse({ error: "Refund processed; order records need support." }, 502);
      }
    }
    return jsonResponse({ success: true, refundId: refundResult.id, status: refundResult.status });
  }
  return jsonResponse({ error: "Unknown checkout action." }, 400);
});
