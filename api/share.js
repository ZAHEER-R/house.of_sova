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

module.exports = (request, response) => {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).send("Method not allowed.");
  }

  const productId = queryValue(request.query.product);
  const title = queryValue(request.query.title).slice(0, 200);
  const description = queryValue(request.query.description).slice(0, 500);
  const image = queryValue(request.query.image);
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(productId) || !title || !image || image.length > 2048) {
    return response.status(400).send("A valid product, title, and image are required.");
  }

  let imageUrl;
  try {
    imageUrl = new URL(image);
  } catch {
    return response.status(400).send("The product image URL is invalid.");
  }
  if (!["http:", "https:"].includes(imageUrl.protocol)) {
    return response.status(400).send("The product image URL must use HTTP or HTTPS.");
  }

  const forwardedHost = queryValue(request.headers["x-forwarded-host"]);
  const host = (forwardedHost || queryValue(request.headers.host)).split(",")[0].trim();
  if (!/^[a-zA-Z0-9.-]+(?::\d{1,5})?$/.test(host)) {
    return response.status(400).send("The request host is invalid.");
  }
  const localHost = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  const protocol = localHost && queryValue(request.headers["x-forwarded-proto"]) === "http" ? "http" : "https";
  const origin = `${protocol}://${host}`;
  const productUrl = new URL("/", origin);
  productUrl.searchParams.set("product", productId);
  const redirectUrl = productUrl.toString();
  const shareUrl = new URL(request.url, origin).toString();
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description || `Take a look at ${title} at House of Sova.`);
  const safeImage = escapeHtml(imageUrl.toString());
  const safeProductUrl = escapeHtml(redirectUrl);
  const scriptUrl = JSON.stringify(redirectUrl).replace(/</g, "\\u003c");

  response.setHeader("Content-Type", "text/html; charset=utf-8");
  response.setHeader("Cache-Control", "public, s-maxage=600, stale-while-revalidate=86400");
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
