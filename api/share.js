"use strict";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function queryValue(value) {
  return typeof value === "string" ? value : "";
}

function readSupabaseConfig(source) {
  const urlMatch = source.match(/\burl\s*:\s*("(?:\\.|[^"\\])*")/);
  const keyMatch = source.match(/\banonKey\s*:\s*("(?:\\.|[^"\\])*")/);
  if (!urlMatch || !keyMatch) throw new Error("The public Supabase configuration could not be parsed.");
  const url = new URL(JSON.parse(urlMatch[1]));
  const anonKey = JSON.parse(keyMatch[1]);
  if (url.protocol !== "https:" || !anonKey) throw new Error("The public Supabase configuration is invalid.");
  return { url, anonKey };
}

async function fetchProduct(origin, productId) {
  const configResponse = await fetch(new URL("/supabase-config.js", origin));
  if (!configResponse.ok) throw new Error(`Supabase configuration request failed (${configResponse.status}).`);
  const { url: supabaseUrl, anonKey } = readSupabaseConfig(await configResponse.text());
  const endpoint = new URL("/rest/v1/products", supabaseUrl);
  endpoint.searchParams.set("id", `eq.${productId}`);
  endpoint.searchParams.set("active", "eq.true");
  endpoint.searchParams.set("select", "id,title,description,image,images,active,status");
  const headers = { apikey: anonKey, Authorization: `Bearer ${anonKey}` };
  let response = await fetch(endpoint, { headers });
  let body = await response.text();
  if (!response.ok && response.status === 400 && /status/i.test(body)) {
    endpoint.searchParams.set("select", "id,title,description,image,images,active");
    response = await fetch(endpoint, { headers });
    body = await response.text();
  }
  if (!response.ok) throw new Error(`Product lookup failed (${response.status}).`);
  const rows = JSON.parse(body);
  const product = Array.isArray(rows) ? rows[0] : null;
  if (!product || product.active !== true || (product.status && product.status !== "published")) return null;
  return {
    title: String(product.title || "").slice(0, 200),
    description: String(product.description || "").slice(0, 500),
    image: product.images?.[0] || product.image || ""
  };
}

module.exports = async (request, response) => {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).send("Method not allowed.");
  }

  const productId = queryValue(request.query.p);
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(productId)) {
    return response.status(400).send("A valid product ID is required.");
  }

  const forwardedHost = queryValue(request.headers["x-forwarded-host"]);
  const host = (forwardedHost || queryValue(request.headers.host)).split(",")[0].trim().toLowerCase();
  const localHost = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  if (host !== "houseofsova.vercel.app" && !localHost) {
    return response.status(400).send("This share link is not available on this host.");
  }
  const protocol = localHost && queryValue(request.headers["x-forwarded-proto"]) === "http" ? "http" : "https";
  const origin = `${protocol}://${host}`;

  let product;
  try {
    product = await fetchProduct(origin, productId);
  } catch (error) {
    console.error("Could not load product share metadata.", error);
    return response.status(502).send("Could not load this product preview. Please try again.");
  }
  if (!product?.title || !product.image) return response.status(404).send("This product is unavailable.");

  let imageUrl;
  try {
    imageUrl = new URL(product.image, origin);
  } catch {
    return response.status(502).send("This product has an invalid primary image URL.");
  }
  if (!["http:", "https:"].includes(imageUrl.protocol)) {
    return response.status(502).send("This product has an invalid primary image URL.");
  }

  const productUrl = new URL("/", origin);
  productUrl.searchParams.set("product", productId);
  const redirectUrl = productUrl.toString();
  const shareUrl = new URL(request.url, origin).toString();
  const safeTitle = escapeHtml(product.title);
  const safeDescription = escapeHtml(product.description || `Take a look at ${product.title} at House of Sova.`);
  const safeImage = escapeHtml(imageUrl.toString());
  const safeProductUrl = escapeHtml(redirectUrl);
  const scriptUrl = JSON.stringify(redirectUrl).replace(/</g, "\\u003c");

  response.setHeader("Content-Type", "text/html; charset=utf-8");
  response.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400");
  return response.status(200).send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${safeTitle} | House of Sova</title>
  <meta name="description" content="${safeDescription}">
  <meta property="og:type" content="product">
  <meta property="og:site_name" content="House of Sova">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDescription}">
  <meta property="og:url" content="${escapeHtml(shareUrl)}">
  <meta property="og:image" content="${safeImage}">
  <meta property="og:image:secure_url" content="${safeImage}">
  <meta property="og:image:alt" content="${safeTitle}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${safeTitle}">
  <meta name="twitter:description" content="${safeDescription}">
  <meta name="twitter:image" content="${safeImage}">
</head>
<body>
  <p>Opening ${safeTitle}… <a href="${safeProductUrl}">View this product</a></p>
  <script>window.location.replace(${scriptUrl});</script>
</body>
</html>`);
};
