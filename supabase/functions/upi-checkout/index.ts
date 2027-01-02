import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";

type JsonObject = Record<string, unknown>;
type UpiProvider = "phonepe" | "paytm";
type ServiceClient = SupabaseClient<any>;
type PhonePeConfig = { clientId: string; clientSecret: string; clientVersion: string };
type PaytmConfig = { merchantId: string; merchantKey: string; website: string };

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
const isRecord = (value: unknown): value is JsonObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown) =>
  typeof value === "string" || typeof value === "number" ? String(value).trim() : "";
const safeEqual = (left: string, right: string) => {
  if (left.length !== right.length) return false;
  let result = 0;
  for (let index = 0; index < left.length; index += 1) {
    result |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return result === 0;
};
const base64ToBytes = (value: string) =>
  Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
const bytesToBase64 = (value: Uint8Array) =>
  btoa(Array.from(value, (byte) => String.fromCharCode(byte)).join(""));
const hex = (value: ArrayBuffer) =>
  Array.from(new Uint8Array(value), (byte) => byte.toString(16).padStart(2, "0")).join("");

let phonePeAccessToken = "";
let phonePeTokenExpiresAt = 0;

function environment(name: string) {
  return Deno.env.get(name)?.trim() || "";
}

function phonePeBaseUrl() {
  return environment("PHONEPE_ENVIRONMENT").toLowerCase() === "production"
    ? "https://api.phonepe.com/apis/pg"
    : "https://api-preprod.phonepe.com/apis/pg-sandbox";
}

function phonePeAuthBaseUrl() {
  return environment("PHONEPE_ENVIRONMENT").toLowerCase() === "production"
    ? "https://api.phonepe.com/apis/identity-manager"
    : "https://api-preprod.phonepe.com/apis/pg-sandbox";
}

function paytmBaseUrl() {
  return environment("PAYTM_ENVIRONMENT").toLowerCase() === "production"
    ? "https://securegw.paytm.in"
    : "https://securegw-stage.paytm.in";
}

function publicSiteUrl() {
  const configuredUrl = environment("SOVA_PUBLIC_SITE_URL");
  if (!configuredUrl) throw new Error("SOVA_PUBLIC_SITE_URL is not configured.");
  const url = new URL(configuredUrl);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("SOVA_PUBLIC_SITE_URL must be a valid public site URL.");
  }
  return url.origin;
}

function providerConfiguration(provider: "phonepe"): PhonePeConfig;
function providerConfiguration(provider: "paytm"): PaytmConfig;
function providerConfiguration(provider: UpiProvider): PhonePeConfig | PaytmConfig;
function providerConfiguration(provider: UpiProvider): PhonePeConfig | PaytmConfig {
  if (provider === "phonepe") {
    const clientId = environment("PHONEPE_CLIENT_ID");
    const clientSecret = environment("PHONEPE_CLIENT_SECRET");
    const clientVersion = environment("PHONEPE_CLIENT_VERSION");
    if (!clientId || !clientSecret || !clientVersion) {
      throw new Error("PhonePe server credentials are not configured.");
    }
    return { clientId, clientSecret, clientVersion };
  }
  const merchantId = environment("PAYTM_MID");
  const merchantKey = environment("PAYTM_MERCHANT_KEY");
  const configuredWebsite = environment("PAYTM_WEBSITE");
  const website = configuredWebsite || (paytmBaseUrl().includes("stage") ? "WEBSTAGING" : "");
  if (!merchantId || !merchantKey || !website) {
    throw new Error("Paytm server credentials are not configured.");
  }
  return { merchantId, merchantKey, website };
}

async function phonePeToken() {
  if (phonePeAccessToken && phonePeTokenExpiresAt > Date.now() + 30_000) return phonePeAccessToken;
  const config = providerConfiguration("phonepe");
  const requestBody = new URLSearchParams({
    client_id: config.clientId,
    client_version: config.clientVersion,
    client_secret: config.clientSecret,
    grant_type: "client_credentials",
  });
  const response = await fetch(`${phonePeAuthBaseUrl()}/v1/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: requestBody,
    signal: AbortSignal.timeout(15000),
  });
  const result: unknown = await response.json();
  if (!response.ok || !isRecord(result) || !text(result.access_token)) {
    console.error(`PhonePe OAuth failed with HTTP ${response.status}.`);
    throw new Error("PhonePe could not authenticate the checkout.");
  }
  phonePeAccessToken = text(result.access_token);
  const expiry = Number(result.expires_at || 0);
  phonePeTokenExpiresAt = expiry > 0 ? expiry * 1000 : Date.now() + 5 * 60_000;
  return phonePeAccessToken;
}

async function paytmChecksum(body: string, merchantKey: string) {
  const keyBytes = new TextEncoder().encode(merchantKey);
  if (keyBytes.length !== 16) {
    throw new Error("Paytm merchant key must be exactly 16 bytes for AES-128.");
  }
  const randomBytes = crypto.getRandomValues(new Uint8Array(3));
  const salt = btoa(String.fromCharCode(...randomBytes)).slice(0, 4);
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${body}|${salt}`));
  const checksumText = `${hex(digest)}${salt}`;
  const key = await crypto.subtle.importKey("raw", keyBytes, { name: "AES-CBC" }, false, ["encrypt"]);
  const encrypted = await crypto.subtle.encrypt({
    name: "AES-CBC",
    iv: new TextEncoder().encode("@@@@&&&&####$$$$"),
  }, key, new TextEncoder().encode(checksumText));
  return bytesToBase64(new Uint8Array(encrypted));
}

async function verifyPaytmChecksum(body: string, merchantKey: string, signature: string) {
  try {
    const keyBytes = new TextEncoder().encode(merchantKey);
    if (keyBytes.length !== 16) return false;
    const key = await crypto.subtle.importKey("raw", keyBytes, { name: "AES-CBC" }, false, ["decrypt"]);
    const decrypted = await crypto.subtle.decrypt({
      name: "AES-CBC",
      iv: new TextEncoder().encode("@@@@&&&&####$$$$"),
    }, key, base64ToBytes(signature));
    const checksumText = new TextDecoder().decode(decrypted);
    const salt = checksumText.slice(-4);
    if (!salt) return false;
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${body}|${salt}`));
    return safeEqual(checksumText, `${hex(digest)}${salt}`);
  } catch {
    return false;
  }
}

function paytmParameterString(parameters: Record<string, string>) {
  return Object.keys(parameters)
    .filter((key) => key !== "CHECKSUMHASH")
    .sort()
    .map((key) => parameters[key] ?? "")
    .join("|");
}

async function createPhonePeOrder(orderId: string, amountPaise: number, userId: string) {
  const token = await phonePeToken();
  const siteUrl = publicSiteUrl();
  const requestBody = {
    merchantOrderId: orderId,
    amount: amountPaise,
    expireAfter: 1200,
    metaInfo: { udf1: userId },
    paymentFlow: {
      type: "PG_CHECKOUT",
      message: `House of Sova order ${orderId}`,
      merchantUrls: { redirectUrl: `${siteUrl}/?upi_order=${encodeURIComponent(orderId)}&upi_provider=phonepe` },
    },
  };
  const response = await fetch(`${phonePeBaseUrl()}/checkout/v2/pay`, {
    method: "POST",
    headers: { Authorization: `O-Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(requestBody),
    signal: AbortSignal.timeout(20000),
  });
  const result: unknown = await response.json();
  if (!response.ok || !isRecord(result) || !text(result.redirectUrl)) {
    console.error(`PhonePe payment initiation failed with HTTP ${response.status}.`);
    throw new Error("PhonePe could not start this payment.");
  }
  const redirectUrl = new URL(text(result.redirectUrl));
  if (redirectUrl.protocol !== "https:" || !redirectUrl.hostname.endsWith(".phonepe.com")) {
    throw new Error("PhonePe returned an invalid checkout URL.");
  }
  return { providerOrderId: orderId, redirectUrl: redirectUrl.toString() };
}

async function createPaytmOrder(
  orderId: string,
  amount: number,
  userId: string,
  supabaseUrl: string,
) {
  const config = providerConfiguration("paytm");
  const requestBody = {
    requestType: "Payment",
    mid: config.merchantId,
    websiteName: config.website,
    orderId,
    txnAmount: { value: amount.toFixed(2), currency: "INR" },
    userInfo: { custId: userId },
    callbackUrl: `${supabaseUrl.replace(/\/+$/, "")}/functions/v1/upi-checkout?callback=paytm`,
  };
  const signature = await paytmChecksum(JSON.stringify(requestBody), config.merchantKey);
  const endpoint = new URL(`${paytmBaseUrl()}/theia/api/v1/initiateTransaction`);
  endpoint.searchParams.set("mid", config.merchantId);
  endpoint.searchParams.set("orderId", orderId);
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ body: requestBody, head: { signature } }),
    signal: AbortSignal.timeout(20000),
  });
  const result: unknown = await response.json();
  const body = isRecord(result) ? result.body : null;
  const txnToken = isRecord(body) ? text(body.txnToken) : "";
  const resultInfo = isRecord(body) ? body.resultInfo : null;
  if (!response.ok || !txnToken || !isRecord(resultInfo) || text(resultInfo.resultStatus) !== "S") {
    console.error(`Paytm payment initiation failed with HTTP ${response.status}.`);
    throw new Error("Paytm could not start this payment.");
  }
  return {
    providerOrderId: orderId,
    checkoutUrl: `${paytmBaseUrl()}/theia/api/v1/showPaymentPage?mid=${encodeURIComponent(config.merchantId)}&orderId=${encodeURIComponent(orderId)}`,
    mid: config.merchantId,
    txnToken,
  };
}

async function providerStatus(provider: UpiProvider, orderId: string) {
  if (provider === "phonepe") {
    const token = await phonePeToken();
    const response = await fetch(
      `${phonePeBaseUrl()}/checkout/v2/order/${encodeURIComponent(orderId)}/status?details=true`,
      { headers: { Authorization: `O-Bearer ${token}` }, signal: AbortSignal.timeout(15000) },
    );
    const result: unknown = await response.json();
    if (!response.ok || !isRecord(result)
      || text(result.orderId || result.merchantOrderId) !== orderId) {
      console.error(`PhonePe order status failed with HTTP ${response.status}.`);
      throw new Error("PhonePe could not verify this payment.");
    }
    const details = Array.isArray(result.paymentDetails) ? result.paymentDetails.filter(isRecord) : [];
    const transaction = details.find((entry) => text(entry.state) === "COMPLETED") || details[0];
    return {
      state: text(result.state).toUpperCase(),
      amountPaise: Number(result.amount),
      transactionId: text(transaction?.transactionId) || orderId,
    };
  }

  const config = providerConfiguration("paytm");
  const requestBody = { mid: config.merchantId, orderId };
  const signature = await paytmChecksum(JSON.stringify(requestBody), config.merchantKey);
  const endpoint = new URL(`${paytmBaseUrl()}/v3/order/status`);
  endpoint.searchParams.set("mid", config.merchantId);
  endpoint.searchParams.set("orderId", orderId);
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ body: requestBody, head: { signature } }),
    signal: AbortSignal.timeout(15000),
  });
  const result: unknown = await response.json();
  if (!response.ok || !isRecord(result) || !isRecord(result.body) || !isRecord(result.head)
    || text(result.body.orderId) !== orderId || text(result.body.mid) !== config.merchantId) {
    console.error(`Paytm order status failed with HTTP ${response.status}.`);
    throw new Error("Paytm could not verify this payment.");
  }
  const responseSignature = text(result.head.signature);
  if (!responseSignature || !await verifyPaytmChecksum(JSON.stringify(result.body), config.merchantKey, responseSignature)) {
    console.error("Paytm order status returned an invalid signature.");
    throw new Error("Paytm returned an unverified payment status.");
  }
  const amount = Number(result.body.txnAmount);
  return {
    state: text(result.body.resultInfo && isRecord(result.body.resultInfo)
      ? result.body.resultInfo.resultStatus
      : result.body.status).toUpperCase(),
    amountPaise: Math.round(amount * 100),
    transactionId: text(result.body.txnId) || orderId,
  };
}

async function verifyOrderStatus(
  service: ServiceClient,
  userId: string,
  provider: UpiProvider,
  orderId: string,
) {
  const { data: order, error: orderError } = await service.from("orders")
    .select("id,user_id,payment_status")
    .eq("id", orderId)
    .maybeSingle();
  if (orderError || !order) {
    if (orderError) console.error("Could not look up UPI checkout order.", orderError);
    return { error: "Order not found for this account.", status: 404 };
  }
  if (order.user_id !== userId) return { error: "Order not found for this account.", status: 404 };
  if (order.payment_status === "Paid") return { status: 200, data: { orderId, status: "paid" } };
  if (order.payment_status !== "Pending") return { status: 200, data: { orderId, status: "failed" } };
  const { data: payment, error: paymentError } = await service.from("payments")
    .select("id,provider,provider_order_id,amount,status")
    .eq("order_id", orderId)
    .maybeSingle();
  if (paymentError || !payment || payment.provider !== provider || payment.provider_order_id !== orderId) {
    if (paymentError) console.error("Could not load UPI payment record.", paymentError);
    return { error: "Payment record not found for this order.", status: 404 };
  }

  let status: { state: string; amountPaise: number; transactionId: string };
  try {
    status = await providerStatus(provider, orderId);
  } catch (error) {
    console.error(`Could not verify ${provider} payment status.`, error);
    return { error: error instanceof Error ? error.message : "Could not verify payment status.", status: 502 };
  }
  if (["COMPLETED", "SUCCESS", "TXN_SUCCESS"].includes(status.state)) {
    if (status.amountPaise !== Math.round(Number(payment.amount) * 100)) {
      console.error(`${provider} payment amount does not match the Sova order.`);
      return { error: "Payment amount does not match the order. Contact support before retrying.", status: 409 };
    }
    const { data: completed, error: completionError } = await service.rpc("complete_checkout_payment", {
      p_order_id: orderId,
      p_provider_payment_id: status.transactionId,
      p_gateway_fee: 0,
      p_gateway_tax: 0,
    });
    if (completionError || completed !== true) {
      console.error(`Could not finalize verified ${provider} payment.`, completionError);
      return { error: "Payment was received but the order needs support. Do not pay again.", status: 502 };
    }
    return { status: 200, data: { orderId, status: "paid" } };
  }
  if (["FAILED", "FAILURE", "TXN_FAILURE", "CANCELLED", "CANCELED"].includes(status.state)) {
    const { error: releaseError } = await service.rpc("release_pending_checkout_order", {
      p_order_id: orderId,
      p_payment_status: "Failed",
    });
    if (releaseError) {
      console.error(`Could not release stock after failed ${provider} payment.`, releaseError);
      return { error: "Payment failed, but the order reservation needs support.", status: 500 };
    }
    return { status: 200, data: { orderId, status: "failed" } };
  }
  return { status: 200, data: { orderId, status: "pending" } };
}

async function handlePaytmCallback(
  request: Request,
  service: ServiceClient,
  supabaseUrl: string,
) {
  const config = providerConfiguration("paytm");
  let fields: Record<string, string>;
  try {
    const formData = await request.formData();
    fields = Object.fromEntries([...formData.entries()].map(([key, value]) => [key, String(value)]));
  } catch {
    return jsonResponse({ error: "Invalid Paytm callback." }, 400);
  }
  const orderId = text(fields.ORDERID);
  const signature = text(fields.CHECKSUMHASH);
  if (!orderId || !signature
    || !await verifyPaytmChecksum(paytmParameterString(fields), config.merchantKey, signature)) {
    return jsonResponse({ error: "Paytm callback signature is invalid." }, 401);
  }
  const { data: order, error: orderError } = await service.from("orders")
    .select("id,user_id,payment_status")
    .eq("id", orderId)
    .maybeSingle();
  if (orderError || !order) {
    if (orderError) console.error("Could not find the Paytm callback order.", orderError);
    return jsonResponse({ error: "Paytm order was not found." }, 404);
  }
  const verification = await verifyOrderStatus(service, order.user_id, "paytm", orderId);
  if (verification.error) return jsonResponse({ error: verification.error }, verification.status);
  const redirect = new URL(publicSiteUrl());
  redirect.searchParams.set("upi_order", orderId);
  redirect.searchParams.set("upi_provider", "paytm");
  return new Response(null, { status: 303, headers: { Location: redirect.toString() } });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const supabaseUrl = environment("SUPABASE_URL");
  const serviceRoleKey = environment("SUPABASE_SERVICE_ROLE_KEY");
  const anonKey = environment("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !serviceRoleKey || !anonKey) {
    console.error("Supabase server configuration is incomplete.");
    return jsonResponse({ error: "UPI checkout is not configured." }, 503);
  }
  const service = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const url = new URL(request.url);
  if (url.searchParams.get("callback") === "paytm") {
    if (request.method !== "POST") return jsonResponse({ error: "Method not allowed." }, 405);
    try {
      return await handlePaytmCallback(request, service, supabaseUrl);
    } catch (error) {
      console.error("Paytm callback could not be processed.", error);
      return jsonResponse({ error: "Could not verify the Paytm payment callback." }, 502);
    }
  }
  if (request.method !== "POST") return jsonResponse({ error: "Method not allowed." }, 405);

  const authorization = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!authorization) return jsonResponse({ error: "Sign in to continue to payment." }, 401);
  const userClient = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${authorization}` } },
  });
  const { data: userResult, error: userError } = await userClient.auth.getUser(authorization);
  if (userError || !userResult.user) return jsonResponse({ error: "Your session has expired. Sign in again." }, 401);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }
  if (!isRecord(body)) return jsonResponse({ error: "Invalid request body." }, 400);
  const provider = text(body.provider).toLowerCase();
  if (provider !== "phonepe" && provider !== "paytm") {
    return jsonResponse({ error: "Choose PhonePe or Paytm UPI." }, 400);
  }

  if (body.action === "verify-order") {
    const orderId = text(body.orderId);
    if (!/^SOVA-[A-F0-9]{12}$/i.test(orderId)) {
      return jsonResponse({ error: "A valid Sova order ID is required." }, 400);
    }
    const result = await verifyOrderStatus(service, userResult.user.id, provider, orderId);
    return result.error
      ? jsonResponse({ error: result.error }, result.status)
      : jsonResponse(result.data, result.status);
  }
  if (body.action !== "create-order") return jsonResponse({ error: "Unknown UPI checkout action." }, 400);
  try {
    providerConfiguration(provider);
    publicSiteUrl();
  } catch (error) {
    console.error(`${provider} checkout configuration is incomplete.`, error);
    return jsonResponse({ error: error instanceof Error ? error.message : "UPI checkout is not configured." }, 503);
  }
  const shippingFeePaise = Number(environment("SOVA_SHIPPING_FEE_PAISE"));
  const freeShippingThresholdPaise = Number(environment("SOVA_FREE_SHIPPING_THRESHOLD_PAISE") || "199900");
  if (!Number.isInteger(shippingFeePaise) || shippingFeePaise < 0 ||
    !Number.isInteger(freeShippingThresholdPaise) || freeShippingThresholdPaise < 0) {
    console.error("Shipping amount configuration is invalid.");
    return jsonResponse({ error: "Checkout shipping configuration is invalid." }, 503);
  }
  if (typeof body.addressId !== "string" || !Array.isArray(body.lines)) {
    return jsonResponse({ error: "A delivery address and cart items are required." }, 400);
  }
  const lines = body.lines.map((line) => {
    if (!isRecord(line)) return { product_id: "", quantity: 0, variant_id: null };
    return {
      product_id: text(line.product_id),
      quantity: Number(line.quantity),
      variant_id: typeof line.variant_id === "string" ? line.variant_id : null,
    };
  });
  if (lines.some((line) => !line.product_id || !Number.isInteger(line.quantity) || line.quantity < 1)) {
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
    console.error("Could not create the pending UPI checkout order.", createError);
    return jsonResponse({ error: createError?.message || "Could not create the order." }, 400);
  }
  const amount = Number(created.amount);
  if (Math.round(amount * 100) < 100) {
    const { error: releaseError } = await service.rpc("release_pending_checkout_order", {
      p_order_id: created.order_id,
      p_payment_status: "Failed",
    });
    if (releaseError) console.error("Could not release a UPI order below the provider minimum.", releaseError);
    return jsonResponse({ error: "UPI providers require an order total of at least ₹1." }, 400);
  }
  const { data: payment, error: paymentError } = await service.from("payments").insert({
    order_id: created.order_id,
    provider,
    amount,
    currency: "INR",
    status: "created",
  }).select("id").single();
  if (paymentError || !payment) {
    console.error("Could not create the UPI payment record.", paymentError);
    const { error: releaseError } = await service.rpc("release_pending_checkout_order", {
      p_order_id: created.order_id,
      p_payment_status: "Failed",
    });
    if (releaseError) console.error("Could not release stock after UPI payment-record failure.", releaseError);
    return jsonResponse({ error: "Could not prepare this payment." }, 500);
  }
  try {
    const paymentDetails = provider === "phonepe"
      ? await createPhonePeOrder(created.order_id, Math.round(amount * 100), userResult.user.id)
      : await createPaytmOrder(created.order_id, amount, userResult.user.id, supabaseUrl);
    const { error: saveError } = await service.from("payments")
      .update({ provider_order_id: paymentDetails.providerOrderId, updated_at: new Date().toISOString() })
      .eq("id", payment.id);
    if (saveError) {
      console.error(`Could not save ${provider} checkout details.`, saveError);
      throw new Error("Could not save the payment order. Contact support before retrying.");
    }
    return jsonResponse({
      orderId: created.order_id,
      ...paymentDetails,
    });
  } catch (error) {
    const { error: releaseError } = await service.rpc("release_pending_checkout_order", {
      p_order_id: created.order_id,
      p_payment_status: "Failed",
    });
    if (releaseError) console.error(`Could not release stock after ${provider} initiation failed.`, releaseError);
    console.error(`${provider} checkout initiation failed.`, error);
    return jsonResponse({
      error: error instanceof Error ? error.message : `Could not start ${provider} checkout.`,
    }, 502);
  }
});
