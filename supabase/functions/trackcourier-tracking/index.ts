import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

type JsonObject = Record<string, unknown>;
type TrackingEvent = {
  description: string;
  location: string | null;
  occurredAt: string;
  eventCode: string | null;
  providerEventId: string;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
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
  typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";

const parseJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    return null;
  }
};

function occurredAt(dateValue: unknown, timeValue: unknown) {
  const date = text(dateValue);
  const time = text(timeValue);
  const dateMatch = date.match(/^(\d{1,2})[-\s]([A-Za-z]{3})[-\s](\d{4})$/);
  if (dateMatch) {
    const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    const month = months.indexOf(dateMatch[2].toLowerCase());
    const clock = time.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
    if (month < 0) return null;
    let hour = clock ? Number(clock[1]) : 0;
    if (clock?.[4]?.toUpperCase() === "PM" && hour < 12) hour += 12;
    if (clock?.[4]?.toUpperCase() === "AM" && hour === 12) hour = 0;
    const timestamp = Date.UTC(
      Number(dateMatch[3]),
      month,
      Number(dateMatch[1]),
      hour,
      clock ? Number(clock[2]) : 0,
      clock?.[3] ? Number(clock[3]) : 0,
    );
    return new Date(timestamp).toISOString();
  }
  const timestamp = Date.parse(`${date} ${time}`.trim());
  return date && Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null;
}

async function eventId(shipmentId: string, event: Omit<TrackingEvent, "providerEventId">) {
  const value = [shipmentId, event.occurredAt, event.eventCode || "", event.description, event.location || ""].join("\u0000");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function normalizeEvents(shipmentId: string, checkpoints: unknown[]): Promise<TrackingEvent[]> {
  const events: TrackingEvent[] = [];
  for (const checkpoint of checkpoints.filter(isRecord)) {
    const description = text(checkpoint.Activity);
    const timestamp = occurredAt(checkpoint.Date, checkpoint.Time);
    if (!description || !timestamp) continue;
    const event = {
      description,
      location: text(checkpoint.Location) || null,
      occurredAt: timestamp,
      eventCode: text(checkpoint.CheckpointState) || null,
    };
    events.push({ ...event, providerEventId: await eventId(shipmentId, event) });
  }
  return events.sort((left, right) => right.occurredAt.localeCompare(left.occurredAt));
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return jsonResponse({ error: "Method not allowed." }, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const apiKey = Deno.env.get("TRACKCOURIER_API_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey || !apiKey) {
    console.error("Tracking service configuration is incomplete.");
    return jsonResponse({ error: "TrackCourier tracking is not configured yet." }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }
  const reference = isRecord(body) ? text(body.tracking) : "";
  const requestedCourier = isRecord(body) ? text(body.courier) : "";
  if (reference.length < 3 || reference.length > 100 || /[\u0000-\u001f]/.test(reference)) {
    return jsonResponse({ error: "Enter a valid order ID or tracking number." }, 400);
  }
  if (requestedCourier.length > 100 || /[\u0000-\u001f]/.test(requestedCourier)) {
    return jsonResponse({ error: "Enter a valid courier name." }, 400);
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
    console.error("Could not look up shipment tracking number.", awbLookupError);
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

  if (orderReference) {
    if (!shipment) return jsonResponse({ error: "No shipment is registered for that order ID." }, 404);
    const bearer = request.headers.get("authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
    if (!bearer || bearer === anonKey) {
      return jsonResponse({ error: "Sign in to look up a shipment by order ID. A tracking number can be entered directly." }, 401);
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

  const trackingNumber = shipment ? text(shipment.awb_number) : reference;
  const courier = text(shipment?.courier) || requestedCourier;
  if (!shipment && /^SOVA-/i.test(reference)) {
    return jsonResponse({ error: "No shipment is registered for that order ID." }, 404);
  }
  if (shipment && !shipment.awb_number) {
    return jsonResponse({
      hasScans: false,
      trackingNumber: null,
      carrier: courier || null,
      estimatedDelivery: shipment.estimated_delivery,
      trackingUrl: shipment.tracking_url,
      events: [],
      message: "A tracking number has not been assigned to this shipment yet.",
    });
  }
  if (!trackingNumber || !courier) {
    return jsonResponse({ error: "Enter the courier name for this tracking number (for example, Blue Dart)." }, 400);
  }

  const url = new URL("https://api.trackcourier.io/v1/track");
  url.searchParams.set("courier", courier);
  url.searchParams.set("tracking_number", trackingNumber);
  let response: Response;
  try {
    response = await fetch(url, {
      headers: { "X-API-Key": apiKey },
      signal: AbortSignal.timeout(15000),
    });
  } catch (error) {
    console.error("TrackCourier request failed.", error);
    return jsonResponse({ error: "Could not contact TrackCourier. Try again shortly." }, 502);
  }
  const payload = await parseJson(response);
  if (!response.ok || !isRecord(payload) || payload.success !== true || !isRecord(payload.data)) {
    const message = isRecord(payload)
      ? text(payload.error) || text(payload.message)
      : "";
    console.error(`TrackCourier returned HTTP ${response.status}.`);
    return jsonResponse({ error: message || "TrackCourier could not retrieve this shipment." }, 502);
  }

  const trackingData = payload.data;
  const checkpoints = Array.isArray(trackingData.Checkpoints) ? trackingData.Checkpoints : [];
  const events = await normalizeEvents(shipment?.id || `public:${trackingNumber}`, checkpoints);
  const status = text(trackingData.MostRecentStatus) || text(trackingData.ShipmentState) || null;
  const firstCheckpoint = checkpoints.find(isRecord);
  const carrier = (firstCheckpoint ? text(firstCheckpoint.CourierName) : "") || courier;
  const trackingUrl = shipment?.tracking_url || null;
  const estimatedDelivery = shipment?.estimated_delivery || null;
  const hasScans = events.length > 0;

  if (!hasScans) {
    return jsonResponse({
      hasScans: false,
      trackingNumber,
      status,
      carrier,
      estimatedDelivery,
      trackingUrl,
      events: [],
      message: text(trackingData.AdditionalInfo) || "TrackCourier has not reported any scans for this shipment yet.",
    });
  }

  if (shipment) {
    const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (status) updates.status = status;
    if (carrier) updates.courier = carrier;
    const { error: shipmentUpdateError } = await service.from("shipments").update(updates).eq("id", shipment.id);
    if (shipmentUpdateError) {
      console.error("Could not save tracking status.", shipmentUpdateError);
      return jsonResponse({ error: "Tracking was received but shipment details could not be saved." }, 500);
    }
    const { error: orderUpdateError } = await service
      .from("orders")
      .update({ carrier })
      .eq("id", shipment.order_id);
    if (orderUpdateError) {
      console.error("Could not update order tracking details.", orderUpdateError);
      return jsonResponse({ error: "Tracking was received but order details could not be saved." }, 500);
    }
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
      console.error("Could not save tracking events.", eventsError);
      return jsonResponse({ error: "Tracking was received but its event history could not be saved." }, 500);
    }
  }

  return jsonResponse({
    hasScans,
    trackingNumber,
    status,
    carrier,
    estimatedDelivery,
    trackingUrl,
    events: events.map(({ description, location, occurredAt }) => ({ description, location, occurredAt })),
  });
});
