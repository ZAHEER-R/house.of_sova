import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

type JsonObject = Record<string, unknown>;

type ShipmentEvent = {
  description: string;
  location: string | null;
  occurredAt: string;
  eventCode: string | null;
  providerEventId: string;
};

const apiBase = "https://apiv2.shiprocket.in/v1/external";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

let cachedToken = "";
let cachedTokenExpiresAt = 0;

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const isRecord = (value: unknown): value is JsonObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const text = (value: unknown) =>
  typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";

const parseJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    return null;
  }
};

const dateOnly = (value: unknown) => {
  const input = text(value);
  if (!input) return null;
  const timestamp = Date.parse(input);
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString().slice(0, 10) : null;
};

const httpsUrl = (value: unknown) => {
  const input = text(value);
  if (!input) return null;
  try {
    const url = new URL(input);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
};

async function eventId(shipmentId: string, event: Omit<ShipmentEvent, "providerEventId">) {
  const value = [shipmentId, event.occurredAt, event.eventCode || "", event.description, event.location || ""].join("\u0000");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function shiprocketToken(forceRefresh = false) {
  const email = Deno.env.get("SHIPROCKET_EMAIL");
  const password = Deno.env.get("SHIPROCKET_PASSWORD");
  if (!email || !password) throw new Error("Shiprocket credentials are not configured.");
  if (!forceRefresh && cachedToken && cachedTokenExpiresAt > Date.now()) return cachedToken;

  const response = await fetch(`${apiBase}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    signal: AbortSignal.timeout(15000),
  });
  const payload = await parseJson(response);
  if (!response.ok || !isRecord(payload) || typeof payload.token !== "string" || !payload.token) {
    console.error(`Shiprocket authentication failed with HTTP ${response.status}.`);
    throw new Error("Shiprocket could not authenticate the tracking request.");
  }
  cachedToken = payload.token;
  cachedTokenExpiresAt = Date.now() + 8 * 24 * 60 * 60 * 1000;
  return cachedToken;
}

async function fetchTracking(awb: string) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const token = await shiprocketToken(attempt > 0);
    const response = await fetch(`${apiBase}/courier/track/awb/${encodeURIComponent(awb)}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(15000),
    });
    const payload = await parseJson(response);
    if (response.status === 401 && attempt === 0) {
      cachedToken = "";
      cachedTokenExpiresAt = 0;
      continue;
    }
    if (!response.ok) {
      console.error(`Shiprocket tracking failed with HTTP ${response.status}.`);
      throw new Error("Shiprocket could not retrieve tracking for this shipment.");
    }
    if (!isRecord(payload) || !isRecord(payload.tracking_data)) {
      console.error("Shiprocket returned an invalid tracking response.");
      throw new Error("Shiprocket returned an invalid tracking response.");
    }
    return payload.tracking_data;
  }
  throw new Error("Shiprocket authentication expired; try tracking again.");
}

async function fetchServiceability(pickupPostcode: string, deliveryPostcode: string, weight: number) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const token = await shiprocketToken(attempt > 0);
    const query = new URLSearchParams({
      pickup_postcode: pickupPostcode,
      delivery_postcode: deliveryPostcode,
      weight: String(weight),
      cod: "0",
    });
    const response = await fetch(`${apiBase}/courier/serviceability/?${query}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(15000),
    });
    const payload = await parseJson(response);
    if (response.status === 401 && attempt === 0) {
      cachedToken = "";
      cachedTokenExpiresAt = 0;
      continue;
    }
    if (!response.ok || !isRecord(payload) || !isRecord(payload.data)
      || !Array.isArray(payload.data.available_courier_companies)) {
      console.error(`Shiprocket serviceability failed with HTTP ${response.status}.`);
      throw new Error("Shiprocket could not check delivery availability.");
    }
    const couriers = payload.data.available_courier_companies.filter(isRecord);
    const firstCourier = couriers[0];
    const days = Number(firstCourier?.estimated_delivery_days);
    return {
      available: couriers.length > 0,
      courier: firstCourier ? text(firstCourier.courier_name) || null : null,
      estimatedDeliveryDays: Number.isFinite(days) && days > 0 ? days : null,
    };
  }
  throw new Error("Shiprocket authentication expired; try the delivery check again.");
}

async function normalizeEvents(shipmentId: string, trackingData: JsonObject): Promise<ShipmentEvent[]> {
  const tracks = Array.isArray(trackingData.shipment_track) ? trackingData.shipment_track.filter(isRecord) : [];
  const topLevelActivities = Array.isArray(trackingData.shipment_track_activities)
    ? trackingData.shipment_track_activities.filter(isRecord)
    : [];
  const activityRows = topLevelActivities.length
    ? topLevelActivities
    : tracks.flatMap((track) => Array.isArray(track.tracking_data) ? track.tracking_data.filter(isRecord) : []);

  const normalized: ShipmentEvent[] = [];
  for (const row of activityRows) {
    const occurredAtInput = text(row.date) || text(row.created_at);
    const timestamp = Date.parse(occurredAtInput);
    const description = text(row.activity) || text(row.status) || text(row["sr-status-label"]);
    if (!description || !Number.isFinite(timestamp)) continue;
    const occurredAt = new Date(timestamp).toISOString();
    const event = {
      description,
      location: text(row.location) || null,
      occurredAt,
      eventCode: text(row["sr-status"]) || text(row.status_code) || null,
    };
    normalized.push({ ...event, providerEventId: await eventId(shipmentId, event) });
  }
  return normalized.sort((left, right) => right.occurredAt.localeCompare(left.occurredAt));
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return jsonResponse({ error: "Method not allowed." }, 405);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }

  if (isRecord(body) && body.action === "serviceability") {
    const deliveryPostcode = text(body.deliveryPostcode);
    const pickupPostcode = Deno.env.get("SHIPROCKET_PICKUP_POSTCODE") || "";
    const weight = body.weight;
    if (!/^\d{6}$/.test(deliveryPostcode) || typeof weight !== "number"
      || !Number.isFinite(weight) || weight < 0.01 || weight > 100) {
      return jsonResponse({ error: "Enter a valid delivery PIN code and product weight." }, 400);
    }
    if (!/^\d{6}$/.test(pickupPostcode)
      || !Deno.env.get("SHIPROCKET_EMAIL") || !Deno.env.get("SHIPROCKET_PASSWORD")) {
      console.error("Shiprocket serviceability credentials or pickup PIN are not configured.");
      return jsonResponse({ error: "Shiprocket delivery availability is not configured yet." }, 503);
    }
    try {
      return jsonResponse(await fetchServiceability(pickupPostcode, deliveryPostcode, weight));
    } catch (error) {
      console.error("Shiprocket serviceability request failed.", error);
      return jsonResponse({ error: "Could not contact Shiprocket to check delivery availability." }, 502);
    }
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    console.error("Supabase server configuration is incomplete.");
    return jsonResponse({ error: "Shipment tracking service is not configured." }, 503);
  }

  const reference = isRecord(body) ? text(body.tracking) : "";
  if (reference.length < 3 || reference.length > 100 || /[\u0000-\u001f]/.test(reference)) {
    return jsonResponse({ error: "Enter a valid order ID or AWB number." }, 400);
  }

  const service = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: awbMatch, error: awbLookupError } = await service
    .from("shipments")
    .select("id,order_id,courier,awb_number,tracking_url,estimated_delivery,status")
    .eq("awb_number", reference)
    .maybeSingle();
  if (awbLookupError) {
    console.error("Could not look up shipment AWB.", awbLookupError);
    return jsonResponse({ error: "Could not find the shipment record." }, 500);
  }

  let shipment = awbMatch;
  let orderReference = false;
  if (!shipment) {
    const { data: orderMatch, error: orderLookupError } = await service
      .from("shipments")
      .select("id,order_id,courier,awb_number,tracking_url,estimated_delivery,status")
      .eq("order_id", reference)
      .maybeSingle();
    if (orderLookupError) {
      console.error("Could not look up shipment order.", orderLookupError);
      return jsonResponse({ error: "Could not find the shipment record." }, 500);
    }
    shipment = orderMatch;
    orderReference = Boolean(orderMatch);
  }
  if (!shipment) {
    if (/^SOVA-/i.test(reference) || !/^[A-Za-z0-9-]{6,30}$/.test(reference)) {
      return jsonResponse({ error: "No shipment is registered for that order ID or AWB." }, 404);
    }
    if (!Deno.env.get("SHIPROCKET_EMAIL") || !Deno.env.get("SHIPROCKET_PASSWORD")) {
      console.error("Shiprocket API credentials are not configured.");
      return jsonResponse({ error: "Shiprocket tracking is not configured yet." }, 503);
    }
    try {
      const trackingData = await fetchTracking(reference);
      if (text(trackingData.track_status) === "0") {
        return jsonResponse({
          hasScans: false,
          trackingNumber: reference,
          carrier: null,
          estimatedDelivery: dateOnly(trackingData.etd),
          trackingUrl: httpsUrl(trackingData.track_url),
          events: [],
          message: text(trackingData.error) || "Shiprocket has not reported tracking scans for this AWB yet.",
        });
      }
      const tracks = Array.isArray(trackingData.shipment_track)
        ? trackingData.shipment_track.filter(isRecord)
        : [];
      const primaryTrack = tracks[0] || {};
      const events = await normalizeEvents(`public:${reference}`, trackingData);
      return jsonResponse({
        hasScans: events.length > 0,
        trackingNumber: reference,
        status: text(primaryTrack.current_status) || events[0]?.description || null,
        carrier: text(primaryTrack.courier_name) || text(primaryTrack.service) || null,
        estimatedDelivery: dateOnly(trackingData.etd) || dateOnly(primaryTrack.edd),
        trackingUrl: httpsUrl(trackingData.track_url),
        events: events.map(({ description, location, occurredAt }) => ({ description, location, occurredAt })),
      });
    } catch (error) {
      console.error("Shiprocket public AWB lookup failed.", error);
      const message = error instanceof Error ? error.message : "Could not contact Shiprocket.";
      return jsonResponse({ error: message }, 502);
    }
  }

  if (orderReference) {
    const bearer = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
    if (!bearer || bearer === anonKey) {
      return jsonResponse({ error: "Sign in to look up a shipment by order ID. An AWB can be tracked directly." }, 401);
    }
    const userClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${bearer}` } },
    });
    const { data: userResult, error: userError } = await userClient.auth.getUser(bearer);
    if (userError || !userResult.user) return jsonResponse({ error: "Sign in to look up a shipment by order ID." }, 401);

    const { data: order, error: orderError } = await service
      .from("orders")
      .select("user_id")
      .eq("id", shipment.order_id)
      .maybeSingle();
    if (orderError || !order) {
      console.error("Could not verify shipment order ownership.", orderError);
      return jsonResponse({ error: "Could not verify the shipment owner." }, 500);
    }
    if (order.user_id !== userResult.user.id) {
      const { data: adminRole, error: roleError } = await service
        .from("user_roles")
        .select("user_id")
        .eq("user_id", userResult.user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (roleError) {
        console.error("Could not verify administrator access for shipment lookup.", roleError);
        return jsonResponse({ error: "Could not verify access to this shipment." }, 500);
      }
      if (!adminRole) return jsonResponse({ error: "That shipment does not belong to this account." }, 403);
    }
  }

  if (!shipment.awb_number) {
    return jsonResponse({
      hasScans: false,
      trackingNumber: null,
      carrier: shipment.courier,
      estimatedDelivery: shipment.estimated_delivery,
      events: [],
      message: "A tracking number has not been assigned to this shipment yet.",
    });
  }
  if (!Deno.env.get("SHIPROCKET_EMAIL") || !Deno.env.get("SHIPROCKET_PASSWORD")) {
    console.error("Shiprocket API credentials are not configured.");
    return jsonResponse({ error: "Shiprocket tracking is not configured yet." }, 503);
  }

  try {
    const trackingData = await fetchTracking(shipment.awb_number);
    const tracks = Array.isArray(trackingData.shipment_track)
      ? trackingData.shipment_track.filter(isRecord)
      : [];
    const primaryTrack = tracks[0] || {};
    const events = await normalizeEvents(shipment.id, trackingData);
    const status = text(primaryTrack.current_status) || events[0]?.description || null;
    const carrier = text(primaryTrack.courier_name) || text(primaryTrack.service) || shipment.courier || null;
    const estimatedDelivery = dateOnly(trackingData.etd) || dateOnly(primaryTrack.edd) || shipment.estimated_delivery;
    const trackingUrl = httpsUrl(trackingData.track_url) || shipment.tracking_url;
    const trackStatus = text(trackingData.track_status);
    if (trackStatus === "0") {
      return jsonResponse({
        hasScans: false,
        trackingNumber: shipment.awb_number,
        carrier,
        estimatedDelivery,
        trackingUrl,
        events: [],
        message: text(trackingData.error) || "Shiprocket has not reported tracking scans for this AWB yet.",
      });
    }

    const shipmentUpdates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (status) shipmentUpdates.status = status;
    if (carrier) shipmentUpdates.courier = carrier;
    if (trackingUrl) shipmentUpdates.tracking_url = trackingUrl;
    if (estimatedDelivery) shipmentUpdates.estimated_delivery = estimatedDelivery;
    const { error: shipmentUpdateError } = await service
      .from("shipments")
      .update(shipmentUpdates)
      .eq("id", shipment.id);
    if (shipmentUpdateError) {
      console.error("Could not save Shiprocket shipment details.", shipmentUpdateError);
      return jsonResponse({ error: "Tracking was received but shipment details could not be saved." }, 500);
    }

    const orderUpdates: Record<string, unknown> = {};
    if (carrier) orderUpdates.carrier = carrier;
    if (trackingUrl) orderUpdates.tracking_url = trackingUrl;
    if (estimatedDelivery) orderUpdates.estimated_delivery = estimatedDelivery;
    if (Object.keys(orderUpdates).length) {
      const { error: orderUpdateError } = await service
        .from("orders")
        .update(orderUpdates)
        .eq("id", shipment.order_id);
      if (orderUpdateError) {
        console.error("Could not update order tracking details.", orderUpdateError);
        return jsonResponse({ error: "Tracking was received but order details could not be saved." }, 500);
      }
    }

    if (events.length) {
      const { error: eventsError } = await service.from("shipment_events").upsert(
        events.map((event) => ({
          shipment_id: shipment.id,
          provider_event_id: event.providerEventId,
          event_code: event.eventCode,
          description: event.description,
          location: event.location,
          occurred_at: event.occurredAt,
          source: "carrier_api",
        })),
        { onConflict: "shipment_id,provider_event_id", ignoreDuplicates: true },
      );
      if (eventsError) {
        console.error("Could not save Shiprocket tracking events.", eventsError);
        return jsonResponse({ error: "Tracking was received but its event history could not be saved." }, 500);
      }
    }

    return jsonResponse({
      hasScans: true,
      trackingNumber: shipment.awb_number,
      status,
      carrier,
      estimatedDelivery,
      trackingUrl,
      events: events.map(({ description, location, occurredAt }) => ({ description, location, occurredAt })),
    });
  } catch (error) {
    console.error("Shiprocket tracking request failed.", error);
    const message = error instanceof Error ? error.message : "Could not contact Shiprocket.";
    return jsonResponse({ error: message }, 502);
  }
});
