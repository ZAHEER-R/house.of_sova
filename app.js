"use strict";

const productsSeed = [
  { id: "sv-101", title: "The Sunday Carryall", category: "Bags", price: 4290, original: 5990, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85", tag: "Best seller" },
  { id: "sv-102", title: "Mira Everyday Flats", category: "Shoes", price: 2890, original: 3790, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85", tag: "Made to move" },
  { id: "sv-103", title: "Solstice Gold Watch", category: "Watches", price: 5490, original: 7490, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85", tag: "A little golden" },
  { id: "sv-104", title: "The Sunday Sunnies", category: "Accessories", price: 1990, original: 2690, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85", tag: "The Sova edit" },
  { id: "sv-105", title: "Isla Soft-Form Tote", category: "Bags", price: 3690, original: 4890, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85", tag: "Just for you" },
  { id: "sv-106", title: "Leena Weekend Heels", category: "Shoes", price: 3290, original: 4490, image: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=85", tag: "Easy elegance" },
  { id: "sv-107", title: "Petal Dial Watch", category: "Watches", price: 4890, original: 6490, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85", tag: "A thoughtful gift" },
  { id: "sv-108", title: "Everyday Mini Crossbody", category: "Bags", price: 2490, original: 3290, image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85", tag: "Your new plus-one" },
  { id: "sv-109", title: "Sunday Linen Shirt", category: "Clothing", price: 2790, original: 3790, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-110", title: "Petal Cotton Day Dress", category: "Clothing", price: 3190, original: 4490, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-111", title: "Saffron City Satchel", category: "Bags", price: 3890, original: 5290, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-112", title: "Olive Weekender", category: "Bags", price: 4590, original: 6290, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-113", title: "Weekend Court Sneakers", category: "Shoes", price: 2790, original: 3690, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-114", title: "Petal Strap Sandals", category: "Shoes", price: 2390, original: 3290, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-115", title: "Aurelia Everyday Hoops", category: "Accessories", price: 1490, original: 1990, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-116", title: "Soft Square Sunglasses", category: "Accessories", price: 1790, original: 2390, image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-117", title: "Terra Minimal Watch", category: "Watches", price: 4790, original: 6490, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" },
  { id: "sv-118", title: "The Easy Layer Overshirt", category: "Clothing", price: 3490, original: 4790, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85", images: ["https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85", "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85"], tag: "Just arrived" }
];
const seedCategories = ["Bags", "Shoes", "Watches", "Accessories", "Clothing"];
let couponsList = ["FIRSTSOVA"];
const seedCategoryImages = {
  Bags: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=650&q=80",
  Shoes: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=650&q=80",
  Watches: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=650&q=80",
  Accessories: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=650&q=80",
  Clothing: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=650&q=80"
};
const heroSlides = [
  { image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1500&q=90", alt: "A thoughtful everyday fashion edit", note: "THE LITTLE THINGS, WELL CHOSEN" },
  { image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1500&q=90", alt: "A considered clothing collection", note: "A LITTLE MORE YOU" },
  { image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1500&q=90", alt: "Bags selected for everyday", note: "MADE FOR THE MOMENTS THAT MATTER" },
  { image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1500&q=90", alt: "A timeless watch detail", note: "THOUGHTFUL DESIGN, EVERY DAY" }
];
const seedOrders = [];
const keys = { products: "sova-products-v2", categories: "sova-categories-v2", categoryImages: "sova-category-images-v2", reviews: "sova-reviews-v2", cart: "sova-cart-v2", likes: "sova-likes-v2", likesOwner: "sova-likes-owner-v2", orders: "sova-orders-v2", user: "sova-user-v2" };
const adminEmail = "zaheerrachakula@gmail.com";
let products = readStore(keys.products, productsSeed);
products = [...products, ...productsSeed.filter((seed) => !products.some((product) => product.id === seed.id))];
let categories = readStore(keys.categories, seedCategories);
let categoryImages = readStore(keys.categoryImages, seedCategoryImages);
let promotions = [];
let coupons = [{ code: "FIRSTSOVA", name: "First Sova order", description: "Welcome offer for your first order", discount_percent: 10, minimum_purchase: 0, active: true }];
let reviews = [];
let cart = readStore(keys.cart, []);
let likes = readStore(keys.likes, []);
let likesOwnerId = readStore(keys.likesOwner, "");
let orders = readStore(keys.orders, seedOrders);
orders = orders.filter((order) => !["SOVA1040", "SOVA1041", "SOVA1042"].includes(order.id));
let customerProfiles = [];
let customerAddresses = [];
let savedAddresses = [];
let pendingCheckoutAddress = null;
let qrPaymentPollTimer = null;
let qrPaymentExpiryTimer = null;
let activeQrPayment = null;
let qrCreationId = 0;
let user = null;
let authSession = null;
let customerProfile = null;
let wishlistId = null;
let wishlistError = "";
let editingAddressId = "";
let addressFormOpen = false;
let supabaseClient = null;
let backendError = "";
let teamAdminData = { staff: [], activity: [], work: [], rewards: [], support: [], error: "", loading: false, loaded: false };
let authProviderStatus = { google: null };
let managedCarouselSlides = [];
let carouselError = "";
let isAdminRoute = document.body.dataset.admin === "true";
const sharedProductId = new URLSearchParams(window.location.search).get("product") || "";
let currentPage = sharedProductId ? "Product" : "Home";
let adminMode = false;
let adminItemTab = "Products";
let adminCustomerTab = "Customers";
let adminRange = "30";
let adminFromDate = "";
let adminToDate = "";
let adminOrderQuery = "";
let adminOrderStatus = "All";
let adminPaymentStatus = "All";
let adminOrderFrom = "";
let adminOrderTo = "";
let adminCustomerSearch = "";
let adminItemSearch = "";
let adminReportOrders = [];
let shopCategory = "All";
let shopQuery = "";
let shopBrand = "All";
let shopSort = "featured";
let shopFiltersOpen = false;
let photoIndexes = {};
let selectedProductId = sharedProductId;
let homeSlide = 0;
let homeCarouselSlides = heroSlides.map((slide, index) => ({ ...slide, sort_order: index, active: true }));
let heroSwipeStart = null;
let revealObserver = null;
let appliedCoupon = "";
let toastTimer;

function readStore(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? structuredClone(fallback) : JSON.parse(saved);
  } catch (error) {
    console.error(`Could not read ${key} from browser storage.`, error);
    return structuredClone(fallback);
  }
}
function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (error) { console.error(`Could not save ${key} to browser storage.`, error); toast("Could not save changes in this browser."); }
}
function esc(value) { return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
function cash(value) { return "₹" + Number(value || 0).toLocaleString("en-IN"); }
function cartSubtotal() { return cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.id)?.price || 0) * line.qty, 0); }
function selectedCoupon() { return coupons.find((coupon) => coupon.code === appliedCoupon && coupon.active) || null; }
function couponDiscount() {
  const coupon = selectedCoupon();
  if (!coupon || cartSubtotal() < Number(coupon.minimum_purchase || 0)) return 0;
  return Math.round(cartSubtotal() * Number(coupon.discount_percent) / 100 * 100) / 100;
}
function clearIneligibleCoupon() {
  const coupon = selectedCoupon();
  if (!coupon || cartSubtotal() >= Number(coupon.minimum_purchase || 0)) return false;
  appliedCoupon = "";
  return true;
}
function cartTotal() { return Math.max(0, cartSubtotal() - couponDiscount()); }
function discount(product) { return Math.max(0, Math.round((1 - product.price / product.original) * 100)); }
function toast(message) {
  const node = document.getElementById("toast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("show"), 2600);
}
function adminRatingMarkup(product) {
  if (product.admin_rating === null || product.admin_rating === undefined || product.admin_rating === "") return "";
  const rating = Number(product.admin_rating);
  if (!Number.isFinite(rating) || rating < 4.5 || rating > 5) return "";
  return `<div class="product-rating"><span>★</span> ${rating.toFixed(1)}</div>`;
}
function productCard(product) {
  const saved = likes.includes(product.id);
  const images = product.images?.length ? product.images : [product.image];
  const activeImage = Math.min(photoIndexes[product.id] || 0, images.length - 1);
  return `<article class="product-card"><div class="product-photo"><img data-action="product" data-id="${esc(product.id)}" src="${esc(images[activeImage])}" alt="${esc(product.title)}" loading="lazy"><span class="product-tag" data-action="product" data-id="${esc(product.id)}">${esc(product.tag || "A Sova find")}</span><span class="discount-label" data-action="product" data-id="${esc(product.id)}">${discount(product)}% off</span>${images.length > 1 ? `<div class="photo-dots">${images.map((_, i) => `<button class="${i === activeImage ? "active" : ""}" data-action="photo" data-id="${esc(product.id)}" data-index="${i}" aria-label="Show product photo ${i + 1}"></button>`).join("")}</div>` : ""}<button class="heart ${saved ? "liked" : ""}" data-action="like" data-id="${esc(product.id)}" aria-label="${saved ? "Remove from" : "Add to"} wishlist">${saved ? "♥" : "♡"}</button><button class="quick-add" data-action="add-cart" data-id="${esc(product.id)}">Add to bag <span>＋</span></button></div><div class="product-info"><span class="product-category">${esc(product.brand || product.category)}</span><h3><button class="product-title-link" data-action="product" data-id="${esc(product.id)}">${esc(product.title)}</button></h3>${adminRatingMarkup(product)}<div class="product-prices"><strong>${cash(product.price)}</strong><del>${cash(product.original)}</del><span>Inclusive of all taxes</span></div></div></article>`;
}
function sectionTitle(kicker, title, action = "") { return `<div class="section-title"><div><span class="eyebrow">${kicker}</span><h2>${title}</h2></div>${action}</div>`; }
function productRail(id, items) {
  return `<div class="product-rail-wrap"><button class="rail-control rail-prev" data-action="rail-scroll" data-target="${esc(id)}" data-direction="-1" aria-label="Scroll products left">‹</button><div class="product-grid product-rail" id="${esc(id)}" tabindex="0" aria-label="Product selection">${items.map(productCard).join("")}</div><button class="rail-control rail-next" data-action="rail-scroll" data-target="${esc(id)}" data-direction="1" aria-label="Scroll products right">›</button></div>`;
}
function renderHome() {
  const featured = products.slice(0, 8);
  const arrivals = products.filter((product) => ["just arrived", "new"].includes(String(product.tag || "").trim().toLowerCase()));
  const freshFinds = (arrivals.length ? arrivals : products.slice(4, 12)).slice(0, 8);
  const brandedProducts = products.filter((product) => product.brand?.trim()).slice(0, 8);
  const slide = homeCarouselSlides[homeSlide] || null;
  const heroMedia = slide
    ? `<img data-home-hero src="${esc(slide.image)}" alt="${esc(slide.alt)}">`
    : `<div class="hero-image-empty">A new Sova moment is coming soon.</div>`;
  const heroNote = slide
    ? `<div class="hero-image-note"><span data-home-note>${esc(slide.note)}</span><span data-home-count>${String(homeSlide + 1).padStart(2, "0")} / ${String(homeCarouselSlides.length).padStart(2, "0")}</span></div>`
    : "";
  const heroControls = homeCarouselSlides.length > 1
    ? `<button class="hero-arrow hero-prev" data-action="hero-prev" aria-label="Previous featured image">‹</button><button class="hero-arrow hero-next" data-action="hero-next" aria-label="Next featured image">›</button><div class="hero-dots" aria-label="Choose a featured image">${homeCarouselSlides.map((_, index) => `<button class="${index === homeSlide ? "active" : ""}" data-action="hero-slide" data-index="${index}" aria-label="Show featured image ${index + 1}" aria-pressed="${index === homeSlide}"></button>`).join("")}</div>`
    : "";
  const celebrationCategories = ["Bags", "Clothing", "Accessories"].filter((name) => categories.includes(name));
  const categoryShelves = categories.map((category, index) => {
    const categoryProducts = products.filter((product) => product.category === category).slice(0, 8);
    if (!categoryProducts.length) return "";
    const id = `home-category-${index}`;
    return `<section class="section category-shelf category-shelf-${index % 2}">${sectionTitle(`${esc(category)} · THE SOVA EDIT`, `Explore ${esc(category.toLowerCase())}`, `<button class="underlink" data-category="${esc(category)}">Shop ${esc(category)} ↗</button>`)}${productRail(id, categoryProducts)}</section>`;
  }).join("");
  return `<section class="hero"><div class="hero-copy"><span class="eyebrow">A softer kind of statement</span><h1>Find your<br><em>forever</em> things.</h1><p>Beautifully considered pieces for the little moments that make a life.</p><button class="button button-dark" data-page="Shop">Discover the collection <span>↗</span></button><div class="hero-footnote"><span>✳</span> Thoughtful design · Everyday luxury</div></div><div class="hero-image" role="region" aria-label="Sova collection highlights">${heroMedia}${heroNote}${heroControls}</div><div class="hero-seal">SOVA<br><span>MADE FOR<br>YOUR EVERYDAY</span></div></section>
  <div class="promise-row"><span>✧ Thoughtfully chosen</span><span>♧ Made to be loved</span><span>↗ Free shipping over ₹1,999</span><span>♡ Easy 7-day returns</span></div>
  <section class="section categories-section">${sectionTitle("THE SOVA EDIT", "A little something for every day")}<div class="category-grid">${categories.map((name) => `<button class="category-tile" data-category="${esc(name)}"><img src="${esc(categoryImages[name] || categoryImages.Bags)}" alt="" loading="lazy"><span>${esc(name)}</span><small>Explore the edit ↗</small></button>`).join("")}</div></section>
  <section class="section featured-section">${sectionTitle("LOVED, LATELY", "Little things, big love", `<button class="underlink" data-page="Shop">Shop all finds ↗</button>`)}${productRail("home-featured", featured)}</section>
  ${brandedProducts.length ? `<section class="section label-section">${sectionTitle("LABELS & MAKERS", "A world of thoughtful design", `<button class="underlink" data-page="Shop">Explore every label ↗</button>`)}${productRail("home-labels", brandedProducts)}</section>` : `<section class="section label-section"><div class="label-empty"><span class="eyebrow">LABELS & MAKERS</span><h2>A world of thoughtful design.</h2><p>Our edit grows as verified labels and makers are added to the collection.</p><button class="button button-outline" data-page="Shop">Explore the Sova edit ↗</button></div></section>`}
  ${freshFinds.length ? `<section class="section fresh-section">${sectionTitle(arrivals.length ? "JUST ARRIVED" : "MORE TO LOVE", arrivals.length ? "New to the edit" : "More lovely finds", `<button class="underlink" data-page="Shop">See the full collection ↗</button>`)}${productRail("home-fresh", freshFinds)}</section>` : ""}
  ${categoryShelves}
  <section class="section celebration-section">${sectionTitle("A LITTLE JOY, FOR EVERY OCCASION", "The celebration edit")}<p class="celebration-intro">Thoughtful gifts and lovely finds for gatherings, milestones, and just-because days.</p><div class="celebration-grid">${celebrationCategories.map((name, index) => `<button class="celebration-tile celebration-tile-${index + 1}" data-category="${esc(name)}"><img src="${esc(categoryImages[name] || categoryImages.Bags)}" alt="" loading="lazy"><span>${name === "Bags" ? "Gifts to carry close" : name === "Clothing" ? "A reason to dress up" : "Little finishing touches"}</span><small>Explore ${esc(name)} ↗</small></button>`).join("")}</div></section>
  <section class="story-band"><div class="story-image"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1100&q=85" alt="Thoughtfully chosen pieces"></div><div class="story-copy"><span class="eyebrow">A NOTE FROM SOVA</span><h2>Less, but<br><em>lovelier.</em></h2><p>We started Sova with a simple thought: getting dressed and choosing a gift should feel personal, not overwhelming. We bring useful, beautiful finds together in one considered edit, with clear details to help you choose what feels right for you.</p><button class="underlink" data-page="About">Get to know us ↗</button></div></section>
  ${reviews.length ? `<section class="section review-section">${sectionTitle("KIND WORDS", "A little love from you")}<div class="review-grid">${reviews.map((review) => `<article class="review-card"><div class="stars">${"★".repeat(Number(review.rating || 1))}</div><p>“${esc(review.text)}”</p><strong>${esc(review.name)}</strong></article>`).join("")}</div><p class="review-note">Approved stories from the Sova community.</p></section>` : ""}
  <section class="newsletter"><span class="eyebrow">A NOTE FROM US, NOW AND THEN</span><h2>Good things in your inbox.</h2><p>New finds, little rituals, and a welcome treat for your first order.</p><form id="newsletter-form"><input type="email" placeholder="Your email address" required aria-label="Your email address"><button class="button button-dark">Count me in ↗</button></form></section>`;
}
function setHomeSlide(index) {
  if (!homeCarouselSlides.length) return;
  homeSlide = (index + homeCarouselSlides.length) % homeCarouselSlides.length;
  const slide = homeCarouselSlides[homeSlide];
  const image = document.querySelector("[data-home-hero]");
  if (!image) return;
  image.classList.remove("hero-slide-enter");
  image.src = slide.image;
  image.alt = slide.alt;
  void image.offsetWidth;
  image.classList.add("hero-slide-enter");
  const note = document.querySelector("[data-home-note]");
  const count = document.querySelector("[data-home-count]");
  if (note) note.textContent = slide.note;
  if (count) count.textContent = `${String(homeSlide + 1).padStart(2, "0")} / ${String(homeCarouselSlides.length).padStart(2, "0")}`;
  document.querySelectorAll(".hero-dots button").forEach((button, buttonIndex) => {
    const selected = buttonIndex === homeSlide;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}
function initScrollReveals() {
  const targets = document.querySelectorAll("#app .section, #app .story-band, #app .newsletter, #app .product-card, #app .festival-banner, #app .shop-head, #app .simple-hero, #app .about-layout, #app .contact-card");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
  }
  targets.forEach((target) => {
    if (target.classList.contains("reveal-ready")) return;
    target.classList.add("reveal-ready");
    revealObserver.observe(target);
  });
}
function renderShop() {
  const q = shopQuery.trim().toLowerCase();
  const filter = shopCategory;
  const sort = shopSort;
  const matchesQuery = (product) => !q || [
    product.title, product.category, product.brand, product.description, JSON.stringify(product.specs || {})
  ].join(" ").toLowerCase().includes(q);
  const categoryProducts = products.filter((product) => filter === "All" || product.category === filter);
  const categoryMatches = categoryProducts.filter(matchesQuery);
  const brandOptions = [...new Set(categoryProducts.map((product) => String(product.brand || "").trim()).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));
  if (shopBrand !== "All" && !brandOptions.includes(shopBrand)) shopBrand = "All";
  let list = categoryMatches.filter((product) => shopBrand === "All" || String(product.brand || "").trim() === shopBrand);
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  const categoryOptions = [...new Set([...categories, ...products.map((product) => product.category)])];
  const categoryLabel = (category) => category === "Clothing" ? "Dresses & clothing" : category;
  const title = q ? `Explore <em>“${esc(shopQuery.trim())}”</em>.` : `Find your next <em>favourite.</em>`;
  return `<section class="shop-head"><span class="eyebrow">THE SOVA COLLECTION</span><h1>${title}</h1><p>${q ? `${list.length} matching finds, filtered from our real product and brand details.` : "Thoughtful pieces, for wherever the day takes you."}</p></section><section class="section shop-section"><div class="shop-toolbar"><span>${list.length} ${list.length === 1 ? "find" : "finds"}</span><div class="shop-controls"><label class="search-input">⌕ <input id="shop-search" type="search" placeholder="Search products or brands" value="${esc(shopQuery)}"></label><button type="button" class="button button-outline filter-toggle" data-action="toggle-shop-filters" aria-expanded="${shopFiltersOpen}"><i class="fa-solid fa-sliders"></i> Filters${shopBrand !== "All" || filter !== "All" ? " · Active" : ""}</button></div></div><div class="shop-filter-panel"${shopFiltersOpen ? "" : " hidden"}><label>Category<select id="category-filter" aria-label="Filter by category"><option value="All"${filter === "All" ? " selected" : ""}>All categories</option>${categoryOptions.map((category) => `<option value="${esc(category)}"${filter === category ? " selected" : ""}>${esc(categoryLabel(category))}</option>`).join("")}</select></label><label>Brand<select id="brand-filter" aria-label="Filter by brand"><option value="All"${shopBrand === "All" ? " selected" : ""}>All brands</option>${brandOptions.map((brand) => `<option value="${esc(brand)}"${shopBrand === brand ? " selected" : ""}>${esc(brand)}</option>`).join("")}</select>${brandOptions.length ? "" : `<small>Brand options appear when matching products have brand details.</small>`}</label><label>Sort by<select id="sort-products" aria-label="Sort products"><option value="featured">Featured</option><option value="low"${sort === "low" ? " selected" : ""}>Price: low to high</option><option value="high"${sort === "high" ? " selected" : ""}>Price: high to low</option></select></label><button type="button" class="underlink" data-action="clear-shop-filters">Clear filters</button></div><div class="product-grid">${list.length ? list.map(productCard).join("") : `<p class="empty-note">No finds just yet. Try another category, brand, or search.</p>`}</div></section>`;
}
function renderProductDetail() {
  const product = products.find((p) => p.id === selectedProductId);
  if (!product) return `<section class="simple-hero"><h1>This find has moved on.</h1><button class="button button-dark" data-page="Home">Back to home</button></section>`;
  const images = product.images?.length ? product.images : [product.image];
  const galleryMedia = [
    ...images.map((src) => ({ type: "image", src })),
    ...(product.video_urls || []).map((src) => ({ type: "video", src }))
  ];
  const activeMediaIndex = Math.min(photoIndexes[product.id] || 0, galleryMedia.length - 1);
  const activeMedia = galleryMedia[activeMediaIndex];
  const detailReviews = reviews.filter((r) => r.productId === product.id);
  const adminRating = adminRatingMarkup(product);
  const description = product.description || `Thoughtfully chosen ${product.category.toLowerCase()} with considered details and an easy, everyday feel. A little Sova lovely, made to be reached for often.`;
  const features = product.features || ["Considered design for everyday wear", "Carefully selected materials", "Packed with care in our Sova box", "Easy 7-day returns"];
  const specs = product.specs || { Category: product.category, Collection: "Sova everyday edit", Price: `${cash(product.price)} · inclusive of taxes`, Care: "Store with care; follow the included product-care card." };
  return `<div class="product-detail-page"><button class="back-link" data-page="Home"><i class="fa-solid fa-arrow-left"></i> Go back to home</button><div class="detail-grid"><div class="detail-gallery"><div class="detail-main-image">${activeMedia.type === "video" ? `<video src="${esc(activeMedia.src)}" controls playsinline preload="metadata" aria-label="${esc(product.title)} product video"></video>` : `<img src="${esc(activeMedia.src)}" alt="${esc(product.title)}">`}${galleryMedia.length > 1 ? `<button class="gallery-arrow previous" data-action="gallery-prev" data-id="${esc(product.id)}" aria-label="Previous product media"><i class="fa-solid fa-chevron-left"></i></button><button class="gallery-arrow next" data-action="gallery-next" data-id="${esc(product.id)}" aria-label="Next product media"><i class="fa-solid fa-chevron-right"></i></button>` : ""}</div>${galleryMedia.length > 1 ? `<div class="detail-thumbnails">${galleryMedia.map((item, i) => `<button class="${i === activeMediaIndex ? "selected" : ""}" data-action="photo" data-id="${esc(product.id)}" data-index="${i}" aria-label="Show product ${item.type === "video" ? "video" : "photo"} ${i + 1}">${item.type === "video" ? `<span class="video-thumbnail"><i class="fa-solid fa-play"></i><small>VIDEO</small></span>` : `<img src="${esc(item.src)}" alt="${esc(product.title)} photo ${i + 1}">`}</button>`).join("")}</div>` : ""}</div><section class="detail-summary"><span class="eyebrow">${esc(product.brand || product.category)} · ${esc(product.category)}</span><h1>${esc(product.title)}</h1>${adminRating ? `<div class="detail-rating-link"><span>★</span> ${esc(Number(product.admin_rating).toFixed(1))} · Sova rating</div>` : ""}${detailReviews.length ? `<button class="detail-rating-link" data-action="reviews-scroll">${detailReviews.length} customer ${detailReviews.length === 1 ? "review" : "reviews"}</button>` : ""}<div class="detail-price"><strong>${cash(product.price)}</strong><del>${cash(product.original)}</del><span class="discount-label">${discount(product)}% off</span></div><p class="tax-note">Inclusive of all taxes · Free shipping over ₹1,999</p><p class="detail-description">${esc(description)}</p><div class="coupon-card"><i class="fa-solid fa-tag"></i><div><b>A little welcome treat</b><small>Use <strong>FIRSTSOVA</strong> for 10% off your order</small></div><button data-action="copy-coupon">Copy</button></div><button class="button button-dark detail-add" data-action="add-cart" data-id="${esc(product.id)}"><i class="fa-solid fa-bag-shopping"></i> Add to bag</button><button class="detail-wishlist" data-action="like" data-id="${esc(product.id)}"><i class="fa-${likes.includes(product.id) ? "solid" : "regular"} fa-heart"></i> ${likes.includes(product.id) ? "Saved to wishlist" : "Add to wishlist"}</button><div class="delivery-check"><label for="pin-check">Check delivery availability</label><div><input id="pin-check" inputmode="numeric" maxlength="6" placeholder="Enter PIN code"><button data-action="check-pin">Check</button></div><small>Delivery estimate requires a connected shipping provider.</small></div><div class="payment-note"><i class="fa-solid fa-shield-halved"></i> Payment options <span>UPI · Cards · Netbanking · COD</span></div></section></div><section class="detail-lower"><div class="detail-info"><h2>Made for your everyday</h2><p>${esc(description)}</p><h3>Why you’ll love it</h3><ul>${features.map((feature) => `<li>${esc(feature)}</li>`).join("")}</ul><details><summary>Product details & specifications</summary><dl>${Object.entries(specs).map(([key, value]) => `<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl></details><details><summary>Shipping, returns & care</summary><p>Shipping estimates and returns are shown as store policy preview. Connect your fulfilment and support services to publish final terms.</p></details></div><section class="detail-reviews" id="product-reviews"><div class="reviews-heading"><div><span class="eyebrow">YOUR SOVA STORIES</span><h2>Customer reviews</h2>${adminRating ? `<p>★ ${Number(product.admin_rating).toFixed(1)} · Sova rating</p>` : ""}${detailReviews.length ? `<p>${detailReviews.length} approved customer ${detailReviews.length === 1 ? "review" : "reviews"}</p>` : ""}</div><button class="button button-outline" data-action="write-review" data-id="${esc(product.id)}">Write a review</button></div><form class="review-form" id="review-form" data-product="${esc(product.id)}"><label>Your rating <select name="rating" required><option value="5">★★★★★ — Loved it</option><option value="4">★★★★☆ — Really lovely</option><option value="3">★★★☆☆ — It's nice</option><option value="2">★★☆☆☆ — Could be better</option><option value="1">★☆☆☆☆ — Not for me</option></select></label><label>Your review<textarea name="review" placeholder="What did you think of your Sova find?" required></textarea></label><label>Add a photo (image URL)<input name="photo" type="url" placeholder="https://…"></label><button class="button button-dark">Share your review</button><small>${supabaseClient ? "Reviews require a delivered order and admin approval." : "Connect Supabase to enforce verified-purchase reviews."}</small></form><div class="review-list">${detailReviews.map((review) => `<article class="review-entry"><div class="stars">${"★".repeat(Number(review.rating || 1))}${"☆".repeat(5 - Number(review.rating || 1))}</div><b>${esc(review.name)}</b><p>${esc(review.text)}</p>${review.photo ? `<img class="review-photo" src="${esc(review.photo)}" alt="Photo shared with this review" loading="lazy">` : ""}</article>`).join("") || `<p class="empty-note">No customer reviews yet.</p>`}</div></section></section></div>`;
}
async function shareProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) { toast("Could not find this product to share."); return; }
  const image = product.images?.[0] || product.image;
  if (!image) { toast("Add a primary product image before sharing this item."); return; }
  const shareOrigin = window.location.hostname.endsWith(".vercel.app")
    ? window.location.origin
    : "https://houseofsova.vercel.app";
  const url = new URL("/api/share", shareOrigin);
  url.searchParams.set("product", product.id);
  url.searchParams.set("image", image);
  url.searchParams.set("title", product.title);
  url.searchParams.set("description", product.description || "");
  const link = url.toString();
  const shareData = { title: product.title, text: `Take a look at ${product.title} at House of Sova.`, url: link };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
      console.error("Could not open the product share sheet.", error);
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(link);
      toast("Product link copied. Share it anywhere.");
      return;
    } catch (error) {
      console.error("Could not copy the product share link.", error);
    }
  }
  window.prompt("Copy this product link to share:", link);
}
function renderTrack() {
  return `<section class="simple-hero"><span class="eyebrow">A LITTLE UPDATE</span><h1>Where is your <em>Sova?</em></h1><p>Enter your order ID or AWB / consignment number to see the latest available update.</p></section><section class="track-card"><div class="tracking-provider"><i class="fa-solid fa-truck-fast"></i><span>Live courier tracking<br><small>Latest carrier scans, fetched securely through TrackCourier</small></span></div><form id="track-form"><input name="tracking" placeholder="Order ID or AWB / consignment number" aria-label="Order ID or AWB / consignment number" required><input name="courier" list="tracking-couriers" placeholder="Courier (for example, Blue Dart)" aria-label="Courier name, required for an AWB lookup"><datalist id="tracking-couriers"><option value="Blue Dart"><option value="Delhivery"><option value="DTDC"><option value="India Post"><option value="Professional Courier"><option value="Shiprocket"><option value="XpressBees"></datalist><button class="button button-dark">Find tracking ↗</button></form><div id="tracking-result" class="tracking-result" aria-live="polite">Use your order ID, or enter the AWB and courier name.</div><p class="tracking-disclaimer">AWB lookups need the courier name and do not require sign-in. Order ID lookups require sign-in.</p></section>`;
}
function profileAddressText(address) {
  return [address.house_street, address.landmark, address.city, address.district, address.state, address.pin_code].filter(Boolean).join(", ");
}
function profileOrderCard(order) {
  const address = order.address_snapshot || {};
  const items = order.item || (Array.isArray(order.items) ? order.items.map((item) => item.title || item.product_title || item.product_id).join(", ") : "Order details unavailable");
  return `<article class="profile-order-card"><div class="profile-order-heading"><div><span class="eyebrow">ORDER ${esc(order.id)}</span><h3>${esc(order.status || "Processing")}</h3></div><strong>${cash(order.amount)}</strong></div><p>${esc(order.date || "")} · ${esc(items)}</p>${order.payment_status ? `<p><b>Payment:</b> ${esc(order.payment_status)}${order.payment_method ? ` · ${esc(order.payment_method)}` : ""}</p>` : ""}<p><b>Deliver to:</b> ${esc(address.receiver_name || order.name || customerProfile?.full_name || "")}${address.phone ? ` · ${esc(address.phone)}` : ""}<br>${esc(profileAddressText(address) || address.city || "Delivery address on order")}</p>${order.tracking_number ? `<small>${esc(order.carrier || "Shipment")} · Tracking / AWB: ${esc(order.tracking_number)}</small>` : ""}</article>`;
}
function renderProfileAddressForm(address = {}) {
  const addressTypes = ["Home", "Work", "Other"];
  const editId = editingAddressId || "";
  return `<form id="profile-address-form" class="profile-address-form"><input type="hidden" name="id" value="${esc(editId)}"><label>Receiver name<input name="receiver_name" value="${esc(address.receiver_name || "")}" required></label><label>Phone number<input name="phone" type="tel" value="${esc(address.phone || "")}" required></label><label>Alternate phone<input name="alternate_phone" type="tel" value="${esc(address.alternate_phone || "")}"></label><label>House / flat and street<input name="house_street" value="${esc(address.house_street || "")}" required></label><label>Landmark<input name="landmark" value="${esc(address.landmark || "")}"></label><label>City / town<input name="city" value="${esc(address.city || "")}" required></label><label>District<input name="district" value="${esc(address.district || "")}" required></label><label>State<input name="state" value="${esc(address.state || "")}" required></label><label>PIN code<input name="pin_code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" value="${esc(address.pin_code || "")}" required></label><label>Address type<select name="address_type">${addressTypes.map((type) => `<option${(address.address_type || "Home") === type ? " selected" : ""}>${type}</option>`).join("")}</select></label><label class="profile-address-instructions">Delivery instructions<textarea name="delivery_instructions" rows="2">${esc(address.delivery_instructions || "")}</textarea></label><label class="profile-default-address"><input type="checkbox" name="is_default"${address.is_default ? " checked" : ""}> Make this my default address</label><div class="profile-address-actions"><button type="submit" class="button button-dark">${editId ? "Save address" : "Add address"}</button>${editId ? `<button type="button" class="button button-outline" data-action="cancel-address-edit">Cancel</button>` : ""}</div></form>`;
}
function renderProfileAddressOverview(address) {
  return `<section class="profile-card profile-home-address"><div class="section-title"><div><span class="eyebrow">DELIVERY DETAILS</span><h2>Saved address</h2></div><button class="underlink" data-page="ProfileDetails">Manage addresses ↗</button></div>${address ? `<div class="profile-home-address-details"><div><strong>${esc(address.receiver_name)}</strong>${address.is_default ? `<span class="profile-default-pill">Default</span>` : ""}</div><p>${esc(profileAddressText(address))}</p><small>${esc(address.phone)}${address.alternate_phone ? ` · Alternate: ${esc(address.alternate_phone)}` : ""}</small><button class="underlink" data-action="edit-profile-address" data-id="${esc(address.id)}">Edit saved address</button></div>` : `<p class="empty-note">No saved address yet. Add one to make checkout quicker.</p><button class="underlink" data-page="ProfileDetails">Add an address ↗</button>`}</section>`;
}
function accountPageHeader(eyebrow, title, description) {
  return `<header class="account-page-head"><button class="back-link" data-page="Profile"><i class="fa-solid fa-arrow-left"></i> Back to your account</button><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${description}</p></header>`;
}
function accountSignout() {
  if (!user) return `<footer class="profile-footer"><p>Sign in to keep your account details together.</p><button class="button button-outline" data-action="login">Sign in</button></footer>`;
  return `<footer class="profile-footer"><p>Finished for now?</p><button class="button button-outline" data-action="customer-signout"><i class="fa-solid fa-arrow-right-from-bracket"></i> Sign out</button></footer>`;
}
function renderProfilePage() {
  const fullName = customerProfile?.full_name || user?.name || "";
  const firstName = (fullName || "there").split(/\s+/)[0];
  const wishlistCount = products.filter((product) => likes.includes(product.id)).length;
  const bagCount = cart.reduce((total, item) => total + Number(item.qty || 1), 0);
  const defaultAddress = savedAddresses.find((address) => address.is_default) || savedAddresses[0];
  const categoriesForAccount = ["Bags", "Clothing", "Shoes", "Watches", "Accessories"].filter((name) => categories.includes(name));
  const tiles = [
    { page: "ProfileDetails", icon: "fa-id-card", title: "Personal details", note: "Your contact details and saved addresses", count: `${savedAddresses.length} ${savedAddresses.length === 1 ? "address" : "addresses"}` },
    { page: "ManageOrders", icon: "fa-box-open", title: "Manage orders", note: "Track purchases, delivery and order status", count: `${orders.length} ${orders.length === 1 ? "order" : "orders"}` },
    { page: "Wishlist", icon: "fa-heart", title: "Wishlist", note: "Find the pieces you have saved", count: `${wishlistCount} saved` },
    { page: "Bag", icon: "fa-bag-shopping", title: "Shopping bag", note: "Review your bag and continue to checkout", count: `${bagCount} ${bagCount === 1 ? "item" : "items"}` },
    { page: "SecurityPrivacy", icon: "fa-shield-halved", title: "Settings & privacy", note: "Sign-in, password recovery and account privacy", count: "Account security" }
  ];
  return `<section class="profile-page"><header class="profile-heading"><span class="eyebrow">YOUR SOVA ACCOUNT</span><h1>Hello, <em>${esc(firstName)}.</em></h1><p>Manage your profile, orders, saved finds and account security in one place.</p><div class="profile-summary"><div><small>Signed in as</small><strong>${esc(user?.email || "")}</strong></div><div><small>Saved delivery address</small><strong>${esc(defaultAddress ? `${defaultAddress.city}, ${defaultAddress.state}` : "Add an address to check out faster")}</strong></div></div></header><div class="profile-content">${renderProfileAddressOverview(defaultAddress)}<section class="profile-destinations" aria-label="Account sections"><div class="section-title"><div><span class="eyebrow">YOUR ACCOUNT</span><h2>What would you like to do?</h2></div></div><div class="profile-tiles">${tiles.map((tile) => `<button class="profile-tile" data-page="${tile.page}"><span class="profile-tile-icon"><i class="fa-solid ${tile.icon}"></i></span><span class="profile-tile-copy"><strong>${tile.title}</strong><small>${tile.note}</small><em>${tile.count} <i class="fa-solid fa-arrow-right"></i></em></span></button>`).join("")}</div></section>${categoriesForAccount.length ? `<section class="profile-card"><div class="section-title"><div><span class="eyebrow">KEEP EXPLORING</span><h2>Shop by category</h2></div><button class="underlink" data-page="Shop">Explore all ↗</button></div><div class="profile-category-grid">${categoriesForAccount.map((category) => `<button class="profile-category-tile" data-category="${esc(category)}"><img src="${esc(categoryImages[category] || categoryImages.Bags || "")}" alt="" loading="lazy"><span>${esc(category === "Clothing" ? "Dresses & clothing" : category)}</span></button>`).join("")}</div></section>` : ""}<section class="profile-card"><div class="section-title"><div><span class="eyebrow">RECENT ACTIVITY</span><h2>Recent orders</h2></div><button class="underlink" data-page="ManageOrders">Manage orders ↗</button></div><div class="profile-order-list">${orders.slice(0, 2).map(profileOrderCard).join("") || `<p class="empty-note">Your recent orders will appear here after checkout.</p>`}</div></section>${accountSignout()}</div></section>`;
}
function renderProfileDetails() {
  const profile = customerProfile || {};
  const editedAddress = savedAddresses.find((address) => address.id === editingAddressId) || {};
  const editorOpen = addressFormOpen || Boolean(editingAddressId);
  return `<section class="profile-page">${accountPageHeader("YOUR DETAILS", "Profile & addresses", "Update your contact details and manage each delivery address independently.")}<div class="profile-content"><div class="profile-columns"><section class="profile-card"><span class="eyebrow">PERSONAL INFORMATION</span><h2>Your details</h2><form id="profile-form" class="profile-form"><label>Full name<input name="full_name" value="${esc(profile.full_name || user?.name || "")}" required></label><label>Email address<input type="email" value="${esc(user?.email || "")}" readonly></label><label>Mobile number<input name="phone" type="tel" value="${esc(profile.phone || "")}" required></label><label>Alternate number<input name="alternate_phone" type="tel" value="${esc(profile.alternate_phone || "")}"></label><button class="button button-dark">Save profile</button></form></section><section class="profile-card"><div class="section-title"><div><span class="eyebrow">DELIVERY DETAILS</span><h2>Saved addresses</h2></div><button class="address-add-toggle" type="button" data-action="toggle-address-form" aria-expanded="${editorOpen}"><span aria-hidden="true">＋</span> Add address</button></div>${savedAddresses.map((address) => `<article class="profile-address-card"><div><b>${esc(address.receiver_name)}</b>${address.is_default ? `<span class="profile-default-pill">Default</span>` : ""}</div><p>${esc(address.phone)}${address.alternate_phone ? ` · ${esc(address.alternate_phone)}` : ""}<br>${esc(profileAddressText(address))}</p><div class="profile-address-card-actions"><button type="button" class="underlink" data-action="edit-profile-address" data-id="${esc(address.id)}">Edit</button><button type="button" class="underlink remove-link" data-action="delete-profile-address" data-id="${esc(address.id)}">Remove</button></div></article>`).join("") || `<p class="empty-note">Add an address to make checkout quicker.</p>`}</section></div><section class="profile-card profile-address-editor" ${editorOpen ? "" : "hidden"}><header class="profile-address-editor-head"><div><span class="eyebrow">ADDRESS BOOK</span><h2>${editingAddressId ? "Edit delivery address" : "Add a delivery address"}</h2></div><button type="button" class="profile-address-close" data-action="close-address-form" aria-label="Close address form">×</button></header>${renderProfileAddressForm(editedAddress)}</section>${accountSignout()}</div></section>`;
}
function renderManageOrders() {
  return `<section class="profile-page">${accountPageHeader("YOUR SOVA STORY", "Manage orders", "Review each purchase, delivery address, payment status and available tracking details.")}<div class="profile-content"><section class="profile-card"><div class="section-title"><div><span class="eyebrow">ORDER HISTORY</span><h2>Your orders</h2></div><span class="admin-record-count">${orders.length} total</span></div><div class="profile-order-list">${orders.map(profileOrderCard).join("") || `<p class="empty-note">Your orders will appear here after checkout. <button class="underlink" data-page="Shop">Explore the collection ↗</button></p>`}</div></section>${accountSignout()}</div></section>`;
}
function renderWishlistPage() {
  const savedProducts = products.filter((product) => likes.includes(product.id));
  return `<section class="profile-page">${accountPageHeader("SAVED FOR A SUNNY DAY", "Your wishlist", "Keep the finds you love together and come back to them whenever you are ready.")}<div class="profile-content"><section class="profile-card"><div class="section-title"><div><span class="eyebrow">YOUR SAVED FINDS</span><h2>${savedProducts.length} ${savedProducts.length === 1 ? "item" : "items"}</h2></div><button class="underlink" data-page="Shop">Keep exploring ↗</button></div><div class="product-grid">${savedProducts.map(productCard).join("") || `<p class="empty-note">Your wishlist is waiting for its first little love. <button class="underlink" data-page="Shop">Find something lovely ↗</button></p>`}</div>${wishlistError ? `<p class="notice" role="alert">Wishlist sync issue: ${esc(wishlistError)}</p>` : ""}</section>${accountSignout()}</div></section>`;
}
function renderBagPage() {
  const lines = cart.map((line) => ({ line, product: products.find((product) => product.id === line.id) }));
  const subtotal = cartSubtotal();
  const savings = couponDiscount();
  const activeCoupon = selectedCoupon();
  const belowCouponMinimum = activeCoupon && subtotal < Number(activeCoupon.minimum_purchase || 0);
  return `<section class="profile-page">${accountPageHeader("YOUR SOVA BAG", "Shopping bag", "Review your choices, update quantities and continue to secure checkout.")}<div class="profile-content"><div class="bag-layout"><section class="profile-card"><div class="section-title"><div><span class="eyebrow">YOUR FINDS</span><h2>${cart.reduce((total, line) => total + Number(line.qty || 1), 0)} items</h2></div><button class="underlink" data-page="Shop">Continue shopping ↗</button></div><div class="bag-lines">${lines.map(({ line, product }) => product ? `<article class="bag-line"><button class="bag-image" data-action="product" data-id="${esc(product.id)}"><img src="${esc(product.image)}" alt="${esc(product.title)}"></button><div class="bag-line-details"><span class="product-category">${esc(product.brand || product.category)}</span><button class="bag-product-title" data-action="product" data-id="${esc(product.id)}">${esc(product.title)}</button><strong>${cash(product.price)}</strong><div class="bag-quantity"><button data-action="bag-quantity" data-id="${esc(product.id)}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${Number(line.qty || 1)}</span><button data-action="bag-quantity" data-id="${esc(product.id)}" data-delta="1" aria-label="Increase quantity">+</button><button class="underlink remove-link" data-action="remove-cart" data-id="${esc(product.id)}">Remove</button></div></div></article>` : `<article class="bag-line"><p>This item is no longer available.</p><button class="underlink remove-link" data-action="remove-cart" data-id="${esc(line.id)}">Remove</button></article>`).join("") || `<p class="empty-note">Your bag is ready for something lovely. <button class="underlink" data-page="Shop">Explore the collection ↗</button></p>`}</div></section><aside class="profile-card bag-summary"><span class="eyebrow">ORDER SUMMARY</span><h2>Ready when you are.</h2><div class="coupon-entry"><form id="coupon-form" class="coupon-form"><input name="code" value="${esc(appliedCoupon)}" placeholder="Coupon code" aria-label="Coupon code"><button class="button button-outline">Apply</button></form><button type="button" class="button button-outline" data-action="available-coupons" data-origin="bag-page">Coupons</button></div>${activeCoupon ? `<div class="coupon-applied"><span>${esc(activeCoupon.name)} · ${Number(activeCoupon.discount_percent)}% off</span><button class="underlink" data-action="remove-coupon">Remove</button></div>${belowCouponMinimum ? `<p class="notice">Minimum purchase of ${cash(activeCoupon.minimum_purchase)} is required to apply this coupon.</p>` : ""}` : ""}<div><span>Items subtotal</span><strong>${cash(subtotal)}</strong></div>${savings ? `<div><span>Discount</span><strong>−${cash(savings)}</strong></div>` : ""}<div><span>Shipping & taxes</span><strong>Calculated at checkout</strong></div><div class="bag-total"><span>Items total</span><strong>${cash(Math.max(0, subtotal - savings))}</strong></div><button class="button button-dark full-button" data-action="checkout"${cart.length ? "" : " disabled"}>Continue to checkout ↗</button><small>Final shipping and tax are calculated from your delivery address at checkout.</small></aside></div>${accountSignout()}</div></section>`;
}
function renderSecurityPrivacy() {
  const provider = authSession?.user?.app_metadata?.provider || "email";
  const confirmed = Boolean(authSession?.user?.email_confirmed_at);
  return `<section class="profile-page">${accountPageHeader("ACCOUNT SETTINGS", "Settings & privacy", "Manage access to your account and learn how your information is protected.")}<div class="profile-content"><section class="profile-card security-card"><span class="eyebrow">SIGN-IN & SECURITY</span><h2>Account access</h2><div class="security-fact"><span>Email address</span><strong>${esc(user?.email || "")}</strong><small>${confirmed ? "Email verified" : "Email verification may be required"}</small></div><div class="security-fact"><span>Sign-in method</span><strong>${esc(provider === "google" ? "Google" : "Email and password")}</strong></div><button class="button button-outline" data-action="profile-password-reset">Send password reset email</button><p class="fine-print">If you use Google sign-in, manage your password with Google. A reset email is useful only when this account has a Sova password.</p></section><section class="profile-card"><span class="eyebrow">PRIVACY</span><h2>Your information</h2><p class="profile-privacy-copy">Your profile, saved addresses, wishlist and order details are associated with your signed-in account. Account data access is enforced by Supabase authentication and row-level security; never share a sign-in link or verification code.</p><button class="underlink" data-page="ProfileDetails">Review your saved details ↗</button></section>${accountSignout()}</div></section>`;
}
function renderContent() {
  if (["Profile", "ProfileDetails", "ManageOrders", "SecurityPrivacy"].includes(currentPage) && !user) {
    return `<section class="simple-hero"><span class="eyebrow">YOUR SOVA ACCOUNT</span><h1>Sign in to continue.</h1><p>Your profile and order information are available after you sign in.</p><button class="button button-dark" data-action="login">Sign in ↗</button></section>`;
  }
  if (currentPage === "Home") {
    const now = Date.now();
    const active = promotions.filter((promotion) => promotion.enabled && new Date(promotion.starts_at).getTime() <= now && new Date(promotion.ends_at).getTime() > now);
    const banner = active.map((promotion) => `<section class="festival-banner">${promotion.image_url ? `<img src="${esc(promotion.image_url)}" alt="${esc(promotion.festival_name)} promotion">` : ""}<div><span class="eyebrow">${esc(promotion.festival_name)}</span><h2>${esc(promotion.offer_text || "A little something lovely")}</h2>${promotion.discount_code ? `<b>Use code ${esc(promotion.discount_code)}</b>` : ""}</div>${promotion.sticker_url ? `<img class="festival-sticker" src="${esc(promotion.sticker_url)}" alt="">` : ""}</section>`).join("");
    return `${banner}${renderHome()}`;
  }
  if (currentPage === "Shop") return renderShop();
  if (currentPage === "Product") return renderProductDetail();
  if (currentPage === "Track") return renderTrack();
  if (currentPage === "Profile") return renderProfilePage();
  if (currentPage === "ProfileDetails") return renderProfileDetails();
  if (currentPage === "ManageOrders") return renderManageOrders();
  if (currentPage === "SecurityPrivacy") return renderSecurityPrivacy();
  if (currentPage === "Wishlist") return renderWishlistPage();
  if (currentPage === "Bag") return renderBagPage();
  if (currentPage === "About") return `<section class="simple-hero"><span class="eyebrow">OUR LITTLE CORNER OF THE WORLD</span><h1>Thoughtfully <em>yours.</em></h1><p>We’re Sova: a welcoming place to discover lovely, useful things for everyday life and the moments worth celebrating.</p></section><section class="about-layout"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85" alt="The Sova way of finding beauty"><div><span class="eyebrow">THE SOVA WAY</span><h2>More feeling.<br>Less fuss.</h2><p>Sova began with a small idea: shopping for something special should feel inspiring, thoughtful, and easy to navigate. We bring bags, shoes, watches, accessories, and clothing together so you can explore a considered edit without the noise.</p><p>We want every product page to help you make a choice that feels right for you, and every order to be met with care from checkout to delivery. We’re building Sova one thoughtful find and one happy customer at a time.</p><button class="button button-dark" data-page="Shop">Come have a look ↗</button></div></section>`;
  if (currentPage === "Contact") return `<section class="simple-hero"><span class="eyebrow">WE’RE ALL EARS</span><h1>Say <em>hello.</em></h1><p>A question, a kind word, or help with your order — we’re right here.</p></section><section class="contact-card"><div><span class="eyebrow">YOUR SOVA PEOPLE</span><h2>Let’s make it lovely.</h2><p>Write to us and we’ll get back to you as soon as we can.</p><p><a href="mailto:sovaluxury@theredgmail.com"><b>sovaluxury@theredgmail.com</b></a><br>Sunday–Saturday · 9am–8pm IST</p></div><form id="contact-form"><label>Your name<input name="name" maxlength="120" required></label><label>Email address<input name="email" type="email" maxlength="254" required></label><label>Topic<select name="subject"><option>Order help</option><option>Customer complaint</option><option>Website issue</option><option>Product question</option><option>Other</option></select></label><label>How can we help?<textarea name="message" rows="4" maxlength="5000" required></textarea></label><button class="button button-dark">Send to Sova support ↗</button><small class="fine-print">Your message is saved to our customer-care inbox for follow-up.</small></form></section>`;
  return renderHome();
}
function renderCouponAdminPanel() {
  return `<div class="admin-panel"><div class="section-title"><div><span class="eyebrow">CUSTOMER OFFERS</span><h2>Coupons</h2></div><button class="button button-dark" data-action="new-coupon">＋ Add coupon</button></div><p class="fine-print">Active coupons appear in the customer bag. Discount and minimum purchase are checked again against live prices on the server at checkout.</p>${coupons.map((coupon) => `<div class="admin-row coupon-admin-row"><span><b>${esc(coupon.name || coupon.code)} · ${Number(coupon.discount_percent)}% off</b><small>${esc(coupon.code)} · Minimum ${cash(coupon.minimum_purchase)} · ${esc(coupon.description || "No reason added")}</small></span><span class="admin-record-count">${coupon.active ? "Active" : "Inactive"}</span><button class="underlink" data-action="edit-coupon" data-code="${esc(coupon.code)}">Edit</button><button class="underlink" data-action="toggle-coupon" data-code="${esc(coupon.code)}" data-active="${coupon.active ? "false" : "true"}">${coupon.active ? "Disable" : "Enable"}</button><button class="underlink remove-link" data-action="delete-coupon" data-code="${esc(coupon.code)}">Delete</button></div>`).join("") || `<p class="empty-note">No coupons yet. Create one to make it available in the customer bag.</p>`}</div>`;
}
async function loadTeamAdminData() {
  if (!supabaseClient || !hasAdminAccess(user) || teamAdminData.loading) return;
  teamAdminData.loading = true;
  teamAdminData.error = "";
  const queries = await Promise.all([
    supabaseClient.from("team_staff").select("email,department,active,updated_at").order("department"),
    supabaseClient.from("team_activity").select("id,department,actor_email,action,entity_type,entity_id,created_at").order("created_at", { ascending: false }).limit(30),
    supabaseClient.from("team_work_items").select("id,department,category,title,status,priority,created_at").order("created_at", { ascending: false }).limit(30),
    supabaseClient.from("team_rewards").select("id,department,staff_email,sales_count,sales_target,coupon_code,status,created_at").order("created_at", { ascending: false }).limit(30),
    supabaseClient.from("support_inbox").select("id,customer_name,customer_email,subject,status,created_at").order("created_at", { ascending: false }).limit(20)
  ]);
  const error = queries.find((result) => result.error)?.error;
  if (error) {
    teamAdminData.error = `Organization records could not be loaded: ${error.message}`;
  } else {
    [teamAdminData.staff, teamAdminData.activity, teamAdminData.work, teamAdminData.rewards, teamAdminData.support] = queries.map((result) => result.data || []);
  }
  teamAdminData.loading = false;
  teamAdminData.loaded = true;
  render();
}
function renderTeamAdminPanel() {
  if (!teamAdminData.loaded && !teamAdminData.loading) void loadTeamAdminData();
  const staffRows = teamAdminData.staff.map((member) => `<article class="team-admin-row"><div><span class="team-pill">${esc(member.department)}</span><b>${esc(member.email)}</b><small>${member.active ? "Access enabled" : "Access paused"} · Updated ${new Date(member.updated_at).toLocaleDateString("en-IN")}</small></div><button class="button button-outline" data-action="team-staff-toggle" data-email="${esc(member.email)}" data-active="${member.active ? "false" : "true"}">${member.active ? "Pause access" : "Restore access"}</button></article>`).join("");
  const rewards = teamAdminData.rewards.map((reward) => `<article class="team-admin-row"><div><b>${esc(reward.staff_email)} · ${esc(reward.department)}</b><small>${Number(reward.sales_count)} / ${Number(reward.sales_target)} sales · ${reward.status === "issued" ? `50% coupon ${esc(reward.coupon_code)}` : "Locked until the sales target is reached"}</small></div>${reward.status === "locked" ? `<form class="team-sales-form" data-id="${esc(reward.id)}"><label>Sales achieved<input name="sales_count" type="number" min="0" value="${Number(reward.sales_count)}" required></label><button class="underlink">Update sales</button></form>` : `<span class="team-pill">Issued</span>`}</article>`).join("");
  const workRows = teamAdminData.work.map((item) => `<article class="team-admin-row"><div><span class="team-pill">${esc(item.department)} · ${esc(item.status.replace("_", " "))}</span><b>${esc(item.title)}</b><small>${esc(item.category.replaceAll("_", " "))} · ${esc(item.priority)} · ${new Date(item.created_at).toLocaleString("en-IN")}</small></div></article>`).join("");
  const supportRows = teamAdminData.support.map((ticket) => `<article class="team-admin-row"><div><span class="team-pill">${esc(ticket.status)}</span><b>${esc(ticket.subject)}</b><small>${esc(ticket.customer_name)} · ${esc(ticket.customer_email)} · ${new Date(ticket.created_at).toLocaleString("en-IN")}</small></div></article>`).join("");
  const activityRows = teamAdminData.activity.map((event) => `<article class="team-admin-row"><div><span class="team-pill">${esc(event.department)}</span><b>${esc(event.action)} · ${esc(event.entity_type.replaceAll("_", " "))}</b><small>${esc(event.actor_email || "Team member")} · ${esc(event.entity_id || "")} · ${new Date(event.created_at).toLocaleString("en-IN")}</small></div></article>`).join("");
  return `<div class="team-admin-tools"><div><span class="eyebrow">PEOPLE & ACCESS</span><h2>Organization teams</h2><p>Four approved Google accounts, each restricted to its own workspace. Pause access here; Google credentials remain managed by Google.</p></div><div><a class="button button-outline" href="team.html">Open staff portal ↗</a> <button class="button button-outline" data-action="team-admin-refresh">Refresh records</button></div></div>${teamAdminData.error ? `<div class="auth-error" role="alert">${esc(teamAdminData.error)} Apply the latest supabase-setup.sql and refresh.</div>` : ""}${teamAdminData.loading ? `<div class="notice">Loading organization records…</div>` : ""}<section class="team-admin-grid"><article class="team-admin-card"><span class="eyebrow">TECHNICAL HEAD</span><b>technicalheadsova@gmail.com</b><small>Monitoring · design issues · bugs · integrations</small></article><article class="team-admin-card"><span class="eyebrow">FINANCE HEAD</span><b>financeheadsova@gmail.com</b><small>Billing · Razorpay · Shiprocket · costs & payments</small></article><article class="team-admin-card"><span class="eyebrow">MANAGEMENT HEAD</span><b>managementheadsova@gmail.com</b><small>Customer care · complaints · maintenance · handoffs</small></article><article class="team-admin-card"><span class="eyebrow">OUTREACH HEAD</span><b>outreachheadsova@gmail.com</b><small>Purchases · customer trends · thoughtful campaigns</small></article></section><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">ACCOUNT ACCESS</span><h2>Team accounts</h2></div></div>${staffRows || `<p class="empty-note">No team accounts. Apply the latest team SQL setup.</p>`}<p class="fine-print">Only the listed Google accounts can sign in. Pausing access takes effect at the database layer. Admin cannot change a Google account password.</p></section><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">SALES INCENTIVES</span><h2>Unlock a 50% team coupon</h2></div></div><p class="fine-print">Choose the sales target and enter verified sales. The coupon is issued only once the target is met, is limited to that staff email, and expires after 90 days.</p><form id="team-reward-form" class="team-reward-form"><label>Department<select name="department" required><option value="technical">Technical</option><option value="finance">Finance</option><option value="management">Management</option><option value="outreach">Outreach</option></select></label><label>Sales target<input name="sales_target" type="number" min="1" required></label><label>Verified sales<input name="sales_count" type="number" min="0" value="0" required></label><button class="button button-dark">Create reward cycle</button></form>${rewards || `<p class="empty-note">No reward cycles yet.</p>`}</section><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">LIVE ORGANIZATION WORK</span><h2>Recent work items</h2></div><span class="admin-record-count">Latest 30</span></div>${workRows || `<p class="empty-note">No team work items have been recorded.</p>`}</section><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">CUSTOMER CARE</span><h2>Support inbox</h2></div></div>${supportRows || `<p class="empty-note">No customer requests yet.</p>`}</section><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">SUPERVISION</span><h2>Team activity</h2></div></div>${activityRows || `<p class="empty-note">Team changes and sign-ins will appear here.</p>`}</section>`;
}
function renderAdmin() {
  const nav = ["Home", "Orders", "Customers", "Items", "Coupons", "Track", "Promotions", "Home carousel", "Organization teams"];
  const sub = currentPage === "AdminHome" ? "Home" : currentPage.replace("Admin", "");
  const adminHeader = `<section class="admin-heading"><div><span class="eyebrow">PRIVATE SOVA ADMIN</span><h1>${sub === "Home" ? "Your little business, at a glance." : esc(sub)}</h1><p>Signed in as ${esc(user?.email || adminEmail)}</p></div><button class="button button-outline" data-action="admin-signout">Sign out</button></section><nav class="admin-tabs">${nav.map((n) => `<button class="${sub === n ? "selected" : ""}" data-admin-page="${n}">${n}</button>`).join("")}</nav>`;
  let content = "";
  if (sub === "Home") {
    const now = Date.now();
    const days = Number(adminRange);
    const defaultStart = now - (days || 30) * 86400000;
    const start = adminRange === "custom" && adminFromDate ? new Date(`${adminFromDate}T00:00:00`).getTime() : defaultStart;
    const end = adminRange === "custom" && adminToDate ? new Date(`${adminToDate}T23:59:59.999`).getTime() : now;
    const filteredOrders = orders.filter((order) => orderTimestamp(order) >= start && orderTimestamp(order) <= end);
    adminReportOrders = filteredOrders;
    const paidOrders = filteredOrders.filter(isPaidOrder);
    const revenue = paidOrders.reduce((sum, order) => sum + orderRevenue(order), 0);
    const refundTotal = filteredOrders.reduce((sum, order) => sum + Number(order.refund_total || 0), 0);
    const shippingCosts = paidOrders.reduce((sum, order) => sum + Number(order.shipping_cost || 0), 0);
    const shippingRevenue = paidOrders.reduce((sum, order) => sum + Number(order.shipping_fee || 0), 0);
    const gatewayFees = paidOrders.reduce((sum, order) => sum + Number(order.gateway_fee || 0), 0);
    const gatewayTaxes = paidOrders.reduce((sum, order) => sum + Number(order.gateway_tax || 0), 0);
    const taxes = paidOrders.reduce((sum, order) => sum + Number(order.tax_total || 0), 0);
    const costedLines = paidOrders.flatMap((order) => orderLines(order).map((item) => ({ order, item })))
      .filter(({ item }) => item.cost_price !== undefined && item.cost_price !== null);
    const grossProfit = costedLines.reduce((sum, { item }) => {
      const quantity = Number(item.quantity || item.qty || 1);
      const unitPrice = Number(item.selling_unit_price || item.unit_price || item.price || 0);
      return sum + (unitPrice * quantity) - Number(item.discount_total || 0) - Number(item.tax_total || 0) - (Number(item.cost_price) * quantity);
    }, 0);
    const allCostsKnown = costedLines.length > 0 && paidOrders.every((order) => orderLines(order).length
      && orderLines(order).every((item) => item.cost_price !== undefined && item.cost_price !== null));
    const shippingCostsKnown = paidOrders.every((order) => order.shipping_cost !== null && order.shipping_cost !== undefined);
    const estimatedNet = allCostsKnown && shippingCostsKnown
      ? grossProfit + shippingRevenue - shippingCosts - gatewayFees - gatewayTaxes - refundTotal
      : null;
    const statusCounts = ["Processing", "Packed", "Dispatched", "Shipped", "In transit", "Delivered", "Cancelled", "Returned", "Refunded"]
      .map((status) => [status, filteredOrders.filter((order) => order.status === status).length]);
    const priorStart = start - (end - start);
    const priorRevenue = orders.filter((order) => orderTimestamp(order) >= priorStart && orderTimestamp(order) < start && isPaidOrder(order))
      .reduce((sum, order) => sum + orderRevenue(order), 0);
    const growth = priorRevenue > 0 ? `${((revenue - priorRevenue) / priorRevenue * 100).toFixed(1)}%` : "—";
    const trendBuckets = Array.from({ length: 7 }, (_, index) => {
      const bucketStart = end - (6 - index) * 86400000;
      const bucketEnd = bucketStart + 86400000;
      const total = paidOrders.filter((order) => orderTimestamp(order) >= bucketStart && orderTimestamp(order) < bucketEnd)
        .reduce((sum, order) => sum + orderRevenue(order), 0);
      return { label: new Date(bucketStart).toLocaleDateString("en-IN", { day: "numeric", month: "short" }), total };
    });
    const maxTrend = Math.max(1, ...trendBuckets.map((bucket) => bucket.total));
    const productSales = new Map();
    const categorySales = new Map();
    filteredOrders.filter((order) => order.status !== "Cancelled").flatMap(orderLines).forEach((item) => {
      const id = item.product_id || item.id || item.title;
      const title = item.product_title || item.title || products.find((p) => p.id === id)?.title || id;
      const quantity = Number(item.quantity || item.qty || 1);
      const price = Number(item.selling_unit_price || item.unit_price || item.price || 0);
      const current = productSales.get(id) || { title, quantity: 0, revenue: 0 };
      current.quantity += quantity;
      current.revenue += price * quantity - Number(item.discount_total || 0);
      productSales.set(id, current);
      const category = products.find((p) => p.id === id)?.category || item.category || "Other";
      categorySales.set(category, (categorySales.get(category) || 0) + price * quantity - Number(item.discount_total || 0));
    });
    const bestSellers = [...productSales.values()].sort((a, b) => b.quantity - a.quantity).slice(0, 5);
    const categoryRevenue = [...categorySales.entries()].sort((a, b) => b[1] - a[1]);
    const count = (status) => filteredOrders.filter((order) => order.status === status).length;
    content = `<div class="admin-toolbar"><label>Sales period<select id="admin-range"><option value="30"${adminRange === "30" ? " selected" : ""}>Past 30 days</option><option value="180"${adminRange === "180" ? " selected" : ""}>Past 6 months</option><option value="365"${adminRange === "365" ? " selected" : ""}>Past 1 year</option><option value="custom"${adminRange === "custom" ? " selected" : ""}>Custom range</option></select></label>${adminRange === "custom" ? `<label>From<input id="admin-from-date" type="date" value="${esc(adminFromDate)}"></label><label>To<input id="admin-to-date" type="date" value="${esc(adminToDate)}"></label>` : ""}<button class="button button-outline" data-action="export-orders">Export report CSV</button></div><div class="admin-stats"><article><span>Total orders</span><strong>${filteredOrders.length}</strong><small>${count("Cancelled")} cancelled</small></article><article><span>Verified sales revenue</span><strong>${cash(revenue)}</strong><small>${growth} vs previous period · ${paidOrders.length} paid orders</small></article><article><span>Gross profit</span><strong>${allCostsKnown ? cash(grossProfit) : "—"}</strong><small>${allCostsKnown ? "Based on private item cost snapshots" : "Cost snapshots required for every paid item"}</small></article><article><span>Estimated net profit</span><strong>${estimatedNet === null ? "—" : cash(estimatedNet)}</strong><small>After shipping, gateway fees and refunds</small></article><article><span>Customers</span><strong>${customerProfiles.length}</strong><small>Registered profiles</small></article><article><span>Products</span><strong>${products.length}</strong><small>Current catalog</small></article><article><span>Return / refund value</span><strong>${cash(refundTotal)}</strong><small>${count("Returned")} returned · ${paidOrders.filter((order) => Number(order.refund_total || 0) > 0).length} refunded orders</small></article></div><div class="admin-status-grid">${statusCounts.map(([status, total]) => `<div><span>${esc(status)}</span><strong>${total}</strong></div>`).join("")}</div><div class="admin-report-grid"><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">SALES TREND</span><h2>Last 7 days</h2></div></div><div class="sales-chart">${trendBuckets.map((bucket) => `<div title="${esc(bucket.label)}: ${cash(bucket.total)}"><span style="height:${Math.max(3, bucket.total / maxTrend * 100)}%"></span><small>${esc(bucket.label)}</small></div>`).join("")}</div></section><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">FINANCIAL BREAKDOWN</span><h2>Separate costs</h2></div></div><div class="admin-detail-row"><span>Shipping</span><strong>${cash(shippingCosts)}</strong></div><div class="admin-detail-row"><span>Gateway fees</span><strong>${cash(gatewayFees)}</strong></div><div class="admin-detail-row"><span>Taxes collected</span><strong>${cash(taxes)}</strong></div><div class="admin-detail-row"><span>Refunds</span><strong>${cash(refundTotal)}</strong></div><small class="fine-print">Taxes are shown separately, not treated as product cost.</small></section><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">TOP ITEMS</span><h2>Best sellers</h2></div></div>${bestSellers.map((item) => `<div class="admin-detail-row"><span>${esc(item.title)} · ${item.quantity} sold</span><strong>${cash(item.revenue)}</strong></div>`).join("") || `<p class="empty-note">Product sales appear after verified orders are recorded.</p>`}</section><section class="admin-panel"><div class="section-title"><div><span class="eyebrow">CATEGORY MIX</span><h2>Revenue by category</h2></div></div>${categoryRevenue.map(([category, amount]) => `<div class="admin-detail-row"><span>${esc(category)}</span><strong>${cash(amount)}</strong></div>`).join("") || `<p class="empty-note">Category revenue appears after orders include item categories.</p>`}</section></div><div class="admin-panel"><div class="section-title"><div><span class="eyebrow">RECENT ACTIVITY</span><h2>Latest orders</h2></div><button class="underlink" data-admin-page="Orders">See all ↗</button></div>${ordersTable(filteredOrders.slice(0, 8))}</div>`;
  } else if (sub === "Orders") {
    const filteredOrders = adminOrderRows();
    content = `<div class="admin-panel"><div class="section-title"><div><span class="eyebrow">FULFILMENT</span><h2>Orders</h2></div><span class="admin-record-count">${filteredOrders.length} of ${orders.length} records</span></div><div class="admin-toolbar"><input id="admin-order-search" type="search" value="${esc(adminOrderQuery)}" placeholder="Search order, AWB, customer or item"><select id="admin-order-status"><option>All</option>${["Processing", "Packed", "Dispatched", "Shipped", "In transit", "Delivered", "Cancelled", "Returned", "Delayed", "Failed"].map((status) => `<option${adminOrderStatus === status ? " selected" : ""}>${status}</option>`).join("")}</select><select id="admin-payment-status"><option>All</option>${["Pending", "Authorized", "Paid", "Failed", "Refunded", "Partially refunded"].map((status) => `<option${adminPaymentStatus === status ? " selected" : ""}>${status}</option>`).join("")}</select><label>From<input id="admin-order-from" type="date" value="${esc(adminOrderFrom)}"></label><label>To<input id="admin-order-to" type="date" value="${esc(adminOrderTo)}"></label><button class="button button-outline" data-action="export-orders">Export CSV</button></div>${ordersTable(filteredOrders)}</div>`;
  }
  else if (sub === "Customers") {
    const customerSubnav = `<div class="admin-subtabs"><button class="${adminCustomerTab === "Customers" ? "selected" : ""}" data-admin-tab="Customers">Customer accounts</button><button class="${adminCustomerTab === "Reviews" ? "selected" : ""}" data-admin-tab="Reviews">Reviews</button></div>`;
    if (adminCustomerTab === "Reviews") {
      content = `<div class="admin-panel"><div class="section-title"><div><span class="eyebrow">A LITTLE LOVE</span><h2>Customer reviews</h2></div><button class="button button-dark" data-action="new-review">＋ Add a review</button></div>${reviews.map((review) => `<div class="admin-row"><span class="review-admin-stars">${"★".repeat(Number(review.rating || 0))}</span><span><b>${esc(review.name)}</b><small>${esc(review.productTitle || review.productId)} · ${esc(review.text)} · ${review.approved ? "Published" : "Needs approval"}</small></span>${review.photo ? `<img class="admin-review-photo" src="${esc(review.photo)}" alt="Customer review photo">` : ""}${!review.approved ? `<button class="underlink" data-action="approve-review" data-id="${esc(review.id)}">Approve</button>` : ""}<button class="underlink remove-link" data-action="remove-review" data-id="${esc(review.id)}">Remove</button></div>`).join("") || `<p class="empty-note">No customer reviews yet.</p>`}<div class="notice">Only delivered-order customers can submit verified reviews. Admin-created reviews are published immediately.</div></div>`;
    } else {
      const query = adminCustomerSearch.trim().toLowerCase();
      const visibleProfiles = customerProfiles.filter((profile) => `${profile.full_name || ""} ${profile.email || ""} ${profile.phone || ""} ${profile.id}`.toLowerCase().includes(query));
      content = `<div class="admin-panel"><div class="section-title"><div><span class="eyebrow">YOUR COMMUNITY</span><h2>Customers</h2></div><span class="admin-record-count">${visibleProfiles.length} of ${customerProfiles.length} accounts</span></div><label class="admin-search-label">Search customers<input id="admin-customer-search" type="search" value="${esc(adminCustomerSearch)}" placeholder="Search name, email, phone or customer ID" aria-label="Search customer records"></label>${visibleProfiles.map((profile) => {
        const addresses = customerAddresses.filter((address) => address.user_id === profile.id);
        const customerOrders = orders.filter((order) => order.user_id === profile.id);
        return `<button class="admin-row customer-detail-row customer-open" data-action="customer-detail" data-id="${esc(profile.id)}"><span class="customer-avatar">${esc((profile.full_name || "S").split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase())}</span><span><b>${esc(profile.full_name || "Sova customer")}</b><small>ID ${esc(profile.id)} · ${esc(profile.email || "")} · ${profile.phone ? `${esc(profile.phone)} · ` : ""}${customerOrders.length} orders · ${addresses.length} saved addresses</small></span><strong>${cash(customerOrders.reduce((sum, order) => sum + Number(order.amount), 0))}</strong><span class="underlink">View details ↗</span></button>`;
      }).join("") || `<p class="empty-note">No matching customer records.</p>`}</div>`;
    }
    content = `${customerSubnav}${content}`;
  } else if (sub === "Items") {
    const itemSubnav = `<div class="admin-subtabs"><button class="${adminItemTab === "Products" ? "selected" : ""}" data-admin-tab="Products">Products</button><button class="${adminItemTab === "Categories" ? "selected" : ""}" data-admin-tab="Categories">Categories</button><button class="${adminItemTab === "Coupons" ? "selected" : ""}" data-admin-tab="Coupons">Coupons</button></div>`;
    if (adminItemTab === "Categories") {
      content = `<div class="admin-panel"><div class="section-title"><div><span class="eyebrow">SHOP BY FEELING</span><h2>Categories</h2></div></div><form id="category-form" class="inline-form"><input name="category" placeholder="Category name" required><input name="image" type="url" placeholder="Category image URL (optional)"><button class="button button-dark">＋ Add category</button></form><div class="category-admin-list">${categories.map((category) => `<span>${esc(category)} <button data-action="remove-category" data-category="${esc(category)}" aria-label="Remove ${esc(category)}">×</button></span>`).join("") || `<p class="empty-note">Add a category to organize your collection.</p>`}</div></div>`;
    } else if (adminItemTab === "Coupons") {
      content = renderCouponAdminPanel();
    } else {
      const itemQuery = adminItemSearch.trim().toLowerCase();
      const visibleProducts = products.filter((product) => product.title.toLowerCase().includes(itemQuery));
      content = `<div class="admin-panel"><div class="section-title"><div><span class="eyebrow">YOUR COLLECTION</span><h2>Items</h2></div><button class="button button-dark" data-action="new-product">＋ Add an item</button></div><label class="admin-search-label">Search items<input id="admin-item-search" type="search" value="${esc(adminItemSearch)}" placeholder="Search product title" aria-label="Search product titles"></label>${visibleProducts.map((product) => `<div class="admin-row item-row"><img src="${esc(product.image)}" alt=""><span><b>${esc(product.title)}</b><small>${esc(product.brand || "No brand set")} · ${cash(product.price)} · ${discount(product)}% off · SKU ${esc(product.sku || "—")} · Stock ${Number(product.stock_quantity || 0)} · ${esc(product.status || "published")}</small></span><label class="item-category-label">Category<select class="admin-item-category" data-id="${esc(product.id)}">${categories.map((category) => `<option value="${esc(category)}"${category === product.category ? " selected" : ""}>${esc(category)}</option>`).join("")}</select></label><button class="underlink" data-action="edit-product" data-id="${esc(product.id)}">Edit</button><button class="underlink remove-link" data-action="remove-product" data-id="${esc(product.id)}">Remove</button></div>`).join("") || `<p class="empty-note">${products.length ? "No items match that title." : "No products yet. Add your first item to publish it to the storefront."}</p>`}</div>`;
    }
    content = `${itemSubnav}${content}`;
  } else if (sub === "Organization teams") {
    content = renderTeamAdminPanel();
  } else if (sub === "Coupons") {
    content = renderCouponAdminPanel();
  } else if (sub === "Track") {
    const withAwb = orders.filter((order) => String(order.tracking_number || "").trim()).length;
    const awaitingAwb = orders.filter((order) => ["Dispatched", "Shipped"].includes(order.status) && !String(order.tracking_number || "").trim()).length;
    const inTransit = orders.filter((order) => order.status === "In transit").length;
    const delivered = orders.filter((order) => order.status === "Delivered").length;
    content = `<div class="shipment-dashboard"><div class="shipment-dashboard-stats"><article><span>AWB assigned</span><strong>${withAwb}</strong><small>Orders with a carrier number</small></article><article><span>Awaiting AWB</span><strong>${awaitingAwb}</strong><small>Dispatched or shipped orders</small></article><article><span>In transit</span><strong>${inTransit}</strong><small>Recorded shipment status</small></article><article><span>Delivered</span><strong>${delivered}</strong><small>Recorded delivery status</small></article></div><div class="admin-panel"><div class="section-title shipment-dashboard-heading"><div><span class="eyebrow">FULFILMENT</span><h2>Shipment tracking</h2><p>Search orders by ID or AWB, then open the order to update shipment details or view carrier-reported events.</p></div><input id="admin-order-search" type="search" value="${esc(adminOrderQuery)}" placeholder="Search order ID or AWB" aria-label="Search order ID or AWB"></div>${ordersTable(adminOrderRows())}<div class="notice">Only carrier-confirmed events should be recorded as scans. Manually entered shipment details are labelled separately.</div></div></div>`;
  }
  else if (sub === "Promotions") content = `<div class="admin-panel"><div class="section-title"><div><span class="eyebrow">SEASONAL CAMPAIGNS</span><h2>Festival banners & marquee</h2></div><button class="button button-dark" data-action="new-promotion">＋ Add promotion</button></div>${promotions.map((promotion) => `<div class="admin-row"><span><b>${esc(promotion.festival_name)}</b><small>${esc(promotion.offer_text)} · ${new Date(promotion.starts_at).toLocaleString("en-IN")} – ${new Date(promotion.ends_at).toLocaleString("en-IN")} · ${promotion.enabled ? "Enabled" : "Disabled"}</small></span><button class="underlink" data-action="edit-promotion" data-id="${esc(promotion.id)}">Edit</button><button class="underlink" data-action="toggle-promotion" data-id="${esc(promotion.id)}" data-enabled="${promotion.enabled ? "false" : "true"}">${promotion.enabled ? "Disable" : "Enable"}</button><button class="underlink remove-link" data-action="remove-promotion" data-id="${esc(promotion.id)}">Remove</button></div>`).join("") || `<p class="empty-note">No promotions scheduled.</p>`}<div class="notice">Promotions display on the customer homepage only between their scheduled dates. Images can be uploaded to the secured Supabase promotion bucket.</div></div>`;
  else if (sub === "Home carousel") content = `<div class="admin-panel"><div class="section-title"><div><span class="eyebrow">HOMEPAGE STORY</span><h2>Home carousel</h2></div><button class="button button-dark" data-action="new-carousel-slide">＋ Add slide</button></div><p class="fine-print">Manage as many slides as you need. Set the display order, replace an image by URL or upload, edit the caption, or turn a slide off without deleting it.</p>${carouselError ? `<div class="notice" role="alert">Carousel data could not be loaded: ${esc(carouselError)}. Apply the latest supabase-setup.sql, then refresh this page.</div>` : ""}${managedCarouselSlides.map((slide, index) => `<article class="carousel-slide-admin"><img src="${esc(slide.image)}" alt="${esc(slide.alt)}" loading="lazy"><form class="carousel-edit-form" data-slide-id="${esc(slide.id)}"><label>Image URL<input type="url" name="image_url" value="${esc(slide.image)}"></label><label>Upload replacement<input type="file" name="imageFile" accept="image/jpeg,image/png,image/webp"></label><label>Image description<input name="alt_text" value="${esc(slide.alt)}" maxlength="240" required></label><label>Caption<input name="note" value="${esc(slide.note)}" maxlength="120"></label><label>Display order<input type="number" name="sort_order" value="${Number(slide.sort_order ?? index)}" step="1" required></label><label class="carousel-active"><input type="checkbox" name="active"${slide.active ? " checked" : ""}> Show on homepage</label><div class="carousel-slide-actions"><button class="button button-outline">Save changes</button><button type="button" class="underlink remove-link" data-action="delete-carousel-slide" data-id="${esc(slide.id)}">Remove</button></div></form></article>`).join("") || `<p class="empty-note">${carouselError ? "No slides are available until the carousel table is set up." : "No carousel slides yet. Add the first image to the homepage."}</p>`}</div>`;
  const backendNotice = backendError ? `<div class="auth-error admin-backend-error" role="alert">Supabase could not load the admin records: ${esc(backendError)}. Run the current setup SQL in Supabase and refresh; sample data is not shown as live business data.</div>` : "";
  return `<section class="admin-view">${adminHeader}<div class="admin-content">${backendNotice}${content}</div></section>`;
}
function hasAdminAccess(account) {
  return account?.email?.toLowerCase() === adminEmail && Boolean(account.emailConfirmed);
}
function ordersTable(rows = orders) {
  const statuses = ["Processing", "Packed", "Dispatched", "Shipped", "In transit", "Delivered", "Cancelled", "Returned", "Refunded", "Delayed", "Failed"];
  return `<div class="table-scroll"><table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>AWB</th><th>Status</th><th>Ordered</th><th></th></tr></thead><tbody>${rows.map((order) => `<tr><td><button class="table-link" data-action="order-detail" data-id="${esc(order.id)}">${esc(order.id)}</button></td><td>${esc(order.name)}</td><td>${esc(order.item)}</td><td>${cash(order.amount)}</td><td>${esc(order.payment_status || "Pending")}</td><td>${esc(order.tracking_number || "—")}</td><td><select class="status-select" data-order="${esc(order.id)}">${statuses.map((status) => `<option${status === order.status ? " selected" : ""}>${status}</option>`).join("")}</select></td><td>${esc(order.date)}</td><td><button class="underlink" data-action="order-detail" data-id="${esc(order.id)}">View</button></td></tr>`).join("") || `<tr><td colspan="9">No live orders yet.</td></tr>`}</tbody></table></div>`;
}
async function orderDetailsModal(order) {
  const address = order.address_snapshot || {};
  const profile = customerProfiles.find((customer) => customer.id === order.user_id);
  const lineItems = Array.isArray(order.items) ? order.items : [];
  const dateTimeValue = (value) => value ? new Date(value).toISOString().slice(0, 16) : "";
  let statusHistory = [];
  let shipmentEvents = [];
  if (supabaseClient) {
    const historyResult = await supabaseClient.from("order_status_history").select("from_status,to_status,changed_at,note").eq("order_id", order.id).order("changed_at", { ascending: false });
    if (historyResult.error) toast(`Could not load order status history: ${historyResult.error.message}`);
    else statusHistory = historyResult.data;
    const shipmentResult = await supabaseClient.from("shipments").select("id").eq("order_id", order.id).maybeSingle();
    if (shipmentResult.error) toast(`Could not load shipment: ${shipmentResult.error.message}`);
    else if (shipmentResult.data) {
      const eventResult = await supabaseClient.from("shipment_events").select("description,location,occurred_at,source").eq("shipment_id", shipmentResult.data.id).order("occurred_at", { ascending: false });
      if (eventResult.error) toast(`Could not load shipment timeline: ${eventResult.error.message}`);
      else shipmentEvents = eventResult.data;
    }
  }
  const itemRows = lineItems.map((item) => `<div class="admin-detail-row"><span>${esc(item.title || item.product_title || item.product_id || "Item")} × ${Number(item.quantity || item.qty || 1)}</span><strong>${cash(Number(item.selling_unit_price || item.unit_price || item.price || 0) * Number(item.quantity || item.qty || 1))}</strong></div>`).join("");
  const historyRows = statusHistory.map((item) => `<div class="admin-detail-row"><span>${esc(item.from_status || "Created")} → ${esc(item.to_status)}${item.note ? ` · ${esc(item.note)}` : ""}</span><small>${esc(new Date(item.changed_at).toLocaleString("en-IN"))}</small></div>`).join("");
  const eventSourceLabel = (source) => source === "carrier_webhook" ? "Carrier webhook" : source === "carrier_api" ? "Carrier API" : "Manually recorded";
  const eventRows = shipmentEvents.map((item) => `<div class="admin-detail-row"><span>${esc(item.description)}${item.location ? ` · ${esc(item.location)}` : ""}<small>${eventSourceLabel(item.source)}</small></span><small>${esc(new Date(item.occurred_at).toLocaleString("en-IN"))}</small></div>`).join("");
  const refreshTrackingButton = supabaseClient && hasAdminAccess(user) && order.tracking_number
    ? `<button type="button" class="button button-outline full-button" data-action="refresh-shipment" data-id="${esc(order.id)}">Refresh tracking from TrackCourier</button>`
    : "";
  openModal(`<div class="modal-top"><span class="eyebrow">ORDER DETAILS · ${esc(order.id)}</span><button class="modal-x" data-action="close">×</button></div><h2>${esc(order.status)}</h2><div class="admin-detail-grid"><div><small>Placed</small><b>${esc(order.date)}</b></div><div><small>Payment</small><b>${esc(order.payment_method || "Not recorded")} · ${esc(order.payment_status || "Pending")}</b></div><div><small>Customer</small><b>${esc(order.name)}${profile?.email ? ` · ${esc(profile.email)}` : ""}${profile?.phone ? ` · ${esc(profile.phone)}` : ""}</b></div><div><small>Dispatched</small><b>${esc(order.dispatched_at ? new Date(order.dispatched_at).toLocaleString("en-IN") : "Not dispatched")}</b></div><div><small>Estimated delivery</small><b>${esc(order.estimated_delivery || "Not available")}</b></div><div><small>Delivered</small><b>${esc(order.delivered_at ? new Date(order.delivered_at).toLocaleString("en-IN") : "Not delivered")}</b></div></div><h3>Delivery address</h3><p>${esc(address.receiver_name || order.name)} · ${esc(address.phone || "")}${address.alternate_phone ? ` / ${esc(address.alternate_phone)}` : ""}<br>${esc(address.house_street || "")}${address.landmark ? `, ${esc(address.landmark)}` : ""}<br>${esc([address.city, address.district, address.state, address.pin_code].filter(Boolean).join(", "))}</p><h3>Items</h3>${itemRows || `<p>${esc(order.item || "Item details unavailable")}</p>`}<div class="cart-total"><span>Order total</span><strong>${cash(order.amount)}</strong></div><h3>Status history</h3>${historyRows || `<p>No status changes recorded yet.</p>`}<h3>Shipment timeline</h3>${refreshTrackingButton}${eventRows || `<p>No carrier events recorded. Do not enter estimated events as scans.</p>`}<h3>Shipment details</h3><form id="shipment-form" data-id="${esc(order.id)}" class="shipment-form"><label>Courier<input name="carrier" value="${esc(order.carrier || "")}"></label><label>Tracking / AWB number<input name="tracking" value="${esc(order.tracking_number || "")}"></label><label>Tracking page URL<input name="trackingUrl" type="url" value="${esc(order.tracking_url || "")}"></label><label>Dispatch date<input name="dispatchedAt" type="datetime-local" value="${dateTimeValue(order.dispatched_at)}"></label><label>Estimated delivery<input name="estimatedDelivery" type="date" value="${esc(order.estimated_delivery || "")}"></label><label>Delivery date<input name="deliveredAt" type="datetime-local" value="${dateTimeValue(order.delivered_at)}"></label><button class="button button-dark full-button">Save shipment details</button></form>`);
  const shipmentForm = document.getElementById("shipment-form");
  if (shipmentForm) {
    const costLabel = document.createElement("label");
    costLabel.textContent = "Actual courier shipping cost (₹)";
    const costInput = document.createElement("input");
    costInput.name = "shippingCost";
    costInput.type = "number";
    costInput.min = "0";
    costInput.step = "0.01";
    costInput.value = order.shipping_cost === null || order.shipping_cost === undefined ? "" : String(order.shipping_cost);
    costLabel.appendChild(costInput);
    shipmentForm.insertBefore(costLabel, shipmentForm.querySelector("button"));
  }
  if (supabaseClient && hasAdminAccess(user) &&
    ["paid", "partially refunded"].includes(String(order.payment_status || "").toLowerCase())) {
    const refundForm = document.createElement("form");
    refundForm.id = "refund-form";
    refundForm.dataset.id = order.id;
    refundForm.innerHTML = `<h3>Process Razorpay refund</h3><label>Amount (₹)<input name="amount" type="number" min="0.01" max="${Math.max(0, Number(order.amount) - Number(order.refund_total || 0))}" step="0.01" required></label><label>Reason<input name="reason" maxlength="500" required></label><button class="button button-outline full-button">Submit refund</button>`;
    document.querySelector("#modal .modal-card")?.appendChild(refundForm);
  }
}
function customerDetailsModal(profile) {
  const addresses = customerAddresses.filter((address) => address.user_id === profile.id);
  const customerOrders = orders.filter((order) => order.user_id === profile.id);
  const suspended = profile.account_status === "suspended";
  openModal(`<div class="modal-top"><span class="eyebrow">CUSTOMER PROFILE · ${esc(profile.account_status || "active")}</span><button class="modal-x" data-action="close">×</button></div><h2>${esc(profile.full_name || "Sova customer")}</h2><p>Customer ID: ${esc(profile.id)}<br>${esc(profile.email || "No email")} · ${esc(profile.phone || "No phone recorded")}${profile.status_reason ? `<br>Account note: ${esc(profile.status_reason)}` : ""}</p><button class="button ${suspended ? "button-outline" : "button-dark"}" data-action="customer-status" data-id="${esc(profile.id)}" data-status="${suspended ? "active" : "suspended"}">${suspended ? "Reactivate account" : "Suspend account"}</button><h3>Saved addresses (${addresses.length})</h3>${addresses.map((address) => `<div class="admin-address-card"><b>${esc(address.receiver_name)} · ${esc(address.phone)}</b><span>${esc(address.alternate_phone || "")}</span><p>${esc(address.house_street)}${address.landmark ? `, ${esc(address.landmark)}` : ""}<br>${esc([address.city, address.district, address.state, address.pin_code].filter(Boolean).join(", "))}</p></div>`).join("") || `<p>No saved addresses.</p>`}<h3>Orders (${customerOrders.length}) · Total spend ${cash(customerOrders.reduce((sum, order) => sum + Number(order.amount || 0), 0))}</h3>${customerOrders.map((order) => `<div class="admin-detail-row"><button class="table-link" data-action="order-detail" data-id="${esc(order.id)}">${esc(order.id)} · ${esc(order.status)}</button><strong>${cash(order.amount)}</strong></div>`).join("") || `<p>No orders yet.</p>`}`);
}
function orderTimestamp(order) {
  const timestamp = new Date(order.created_at || order.date || 0).getTime();
  return Number.isFinite(timestamp) ? timestamp : 0;
}
function isPaidOrder(order) {
  return ["paid", "captured", "succeeded", "completed", "refunded", "partially refunded", "refund pending"].includes(String(order.payment_status || "").toLowerCase())
    && order.status !== "Cancelled";
}
function orderRevenue(order) {
  const subtotal = Number(order.subtotal || 0);
  return Math.max(0, (subtotal || Number(order.amount || 0)) - Number(order.discount_total || 0)
    - Number(order.tax_total || 0) + Number(order.shipping_fee || 0) - Number(order.refund_total || 0));
}
function orderLines(order) {
  return Array.isArray(order.items) ? order.items : [];
}
function adminOrderRows() {
  const from = adminOrderFrom ? new Date(`${adminOrderFrom}T00:00:00`).getTime() : 0;
  const to = adminOrderTo ? new Date(`${adminOrderTo}T23:59:59.999`).getTime() : Number.MAX_SAFE_INTEGER;
  const query = adminOrderQuery.trim().toLowerCase();
  return orders.filter((order) => {
    const timestamp = orderTimestamp(order);
    const matchesQuery = !query || `${order.id} ${order.tracking_number || ""} ${order.name} ${order.item}`.toLowerCase().includes(query);
    const matchesStatus = adminOrderStatus === "All" || order.status === adminOrderStatus;
    const matchesPayment = adminPaymentStatus === "All" || String(order.payment_status || "").toLowerCase() === adminPaymentStatus.toLowerCase();
    return matchesQuery && matchesStatus && matchesPayment && timestamp >= from && timestamp <= to;
  });
}
function downloadOrdersCSV(rows) {
  const columns = ["order_id", "customer", "items", "amount_inr", "payment_status", "order_status", "tracking_number", "ordered_at"];
  const cell = (value) => {
    let text = String(value ?? "");
    if (/^\s*[=+\-@]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  };
  const lines = [columns.map(cell).join(",")].concat(rows.map((order) => [
    order.id, order.name, order.item, Number(order.amount || 0), order.payment_status,
    order.status, order.tracking_number, order.created_at || order.date
  ].map(cell).join(",")));
  const blob = new Blob([lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sova-orders-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
function render() {
  const app = document.getElementById("app");
  if (!app) return;
  if (isAdminRoute) {
    if (!supabaseClient) app.innerHTML = renderAdminSignIn("Add your Supabase project URL and public anon key to supabase-config.js, then run the SQL setup before using admin.");
    else if (!user) app.innerHTML = renderAdminSignIn(backendError || "Sign in with the one designated administrator account.");
    else if (!hasAdminAccess(user)) app.innerHTML = renderAdminSignIn("Only the confirmed designated administrator account is authorized.");
    else app.innerHTML = renderAdmin();
  } else {
    app.innerHTML = renderContent();
  }
  const productMainMedia = app.querySelector(".detail-main-image");
  if (productMainMedia) {
    const productVideo = productMainMedia.querySelector("video");
    if (productVideo) productVideo.setAttribute("controlsList", "nodownload");
    else if (productMainMedia.querySelector("img")) {
      const shareButton = document.createElement("button");
      shareButton.type = "button";
      shareButton.className = "product-share";
      shareButton.dataset.action = "share-product";
      shareButton.dataset.id = selectedProductId;
      shareButton.setAttribute("aria-label", "Share this product");
      shareButton.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i>';
      productMainMedia.append(shareButton);
    }
  }
  const profileAction = document.querySelector(".site-header .header-actions .icon-action");
  if (profileAction) {
    profileAction.dataset.action = user ? "profile" : "login";
    profileAction.setAttribute("aria-label", user ? "Your profile" : "Sign in");
  }
  initScrollReveals();
  document.querySelectorAll(".nav-item, .dock-link").forEach((el) => el.classList.toggle("active", el.dataset.page === currentPage || (currentPage === "Wishlist" && el.dataset.action === "wishlist")));
  const toggle = document.getElementById("cart-count");
  const dock = document.getElementById("dock-count");
  const categoryNav = document.getElementById("dynamic-category-nav");
  if (categoryNav) categoryNav.innerHTML = categories.map((category) => `<button class="nav-item" data-category="${esc(category)}">${esc(category)}</button>`).join("");
  const announcement = document.querySelector(".announcement");
  if (announcement) {
    const currentPromo = promotions.find((promotion) => promotion.enabled && promotion.marquee_text
      && new Date(promotion.starts_at).getTime() <= Date.now() && new Date(promotion.ends_at).getTime() > Date.now());
    announcement.textContent = currentPromo?.marquee_text || "A little something lovely — enjoy 10% off your first order · Use code FIRSTSOVA";
  }
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  if (toggle) toggle.textContent = count;
  if (dock) dock.textContent = count;
}
function openModal(markup) {
  const modal = document.getElementById("modal");
  modal.innerHTML = `<section class="modal-card" role="dialog" aria-modal="true">${markup}</section>`;
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
}
function openWideModal(markup) {
  openModal(markup);
  document.querySelector("#modal .modal-card")?.classList.add("modal-card-wide");
}
function closeModal() {
  qrCreationId += 1;
  if (qrPaymentPollTimer) clearInterval(qrPaymentPollTimer);
  if (qrPaymentExpiryTimer) clearTimeout(qrPaymentExpiryTimer);
  qrPaymentPollTimer = null;
  qrPaymentExpiryTimer = null;
  const qrPayment = activeQrPayment;
  activeQrPayment = null;
  if (qrPayment) {
    qrPayment.invoke({ action: "cancel-upi-qr", orderId: qrPayment.orderId }).catch((error) => {
      console.error("Could not cancel the UPI QR payment.", error);
      toast(error.message || "Could not confirm payment cancellation. Check My Orders before retrying.");
    });
  }
  const modal = document.getElementById("modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = "";
}
function loginModal() {
  const googleDisabled = authProviderStatus.google !== true;
  openModal(`<div class="modal-top"><span class="eyebrow">WELCOME TO SOVA</span><button class="modal-x" data-action="close">×</button></div><h2>A little closer to lovely.</h2><p>Sign in or create your account to keep your orders and saved finds together.</p><div class="auth-tabs"><button class="selected" data-auth-tab="signin">Email sign in</button><button data-auth-tab="signup">Create account</button></div><form id="auth-signin" class="auth-panel"><label>Email address<input type="email" name="email" placeholder="you@example.com" autocomplete="email" required></label><label>Password<input type="password" name="password" autocomplete="current-password" required></label><button class="button button-dark full-button">Sign in</button><button type="button" class="underlink" data-action="reset-password">Forgot password?</button></form><form id="auth-signup" class="auth-panel" hidden><label>Your name<input name="name" autocomplete="name" required></label><label>Email address<input type="email" name="email" autocomplete="email" required></label><label>Create password<input type="password" name="password" minlength="8" autocomplete="new-password" required></label><button class="button button-dark full-button">Create account</button></form><button class="google-button" data-action="google"${googleDisabled ? " disabled title=\"Enable Google sign-in in Supabase Auth settings\"" : ""}><i class="fa-brands fa-google"></i> ${googleDisabled ? "Google sign-in · Setup needed" : "Continue with Google"}</button>`);
}
const productionAuthOrigin = "https://sova-store-e75d0.web.app";
function getAuthRedirectUrl() {
  if (!["http:", "https:"].includes(window.location.protocol)) {
    toast("Authentication requires Sova to be served over HTTPS or localhost, not file://.");
    return null;
  }
  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const origin = isLocal ? productionAuthOrigin : window.location.origin;
  return new URL(window.location.pathname, origin).toString();
}
function renderAdminSignIn(message) {
  const googleDisabled = authProviderStatus.google !== true;
  return `<section class="admin-login-page"><a class="brand admin-brand" href="index.html"><span class="brand-word">S<span class="sova-face">o</span>va</span><span class="brand-caption">ADMINISTRATION</span></a><div class="admin-login-card"><span class="eyebrow">PRIVATE ADMIN ACCESS</span><h1>Sova Admin</h1><p>${esc(message)}</p>${backendError ? `<p class="auth-error">${esc(backendError)}</p>` : ""}<form id="admin-login-form"><label>Admin email<input type="email" name="email" value="${adminEmail}" autocomplete="username" readonly required></label><label>Password<input type="password" name="password" autocomplete="current-password" required></label><button class="button button-dark full-button">Sign in securely</button><button type="button" class="underlink" data-action="admin-reset">Send password reset email</button></form><button class="google-button" data-action="google"${googleDisabled ? " disabled title=\"Enable Google sign-in in Supabase Auth settings\"" : ""}><i class="fa-brands fa-google"></i> ${googleDisabled ? "Google sign-in · Setup needed" : "Continue with Google"}</button><p class="fine-print">Only this confirmed administrator account is authorized. Create or reset its password in Supabase Auth; the password is never stored in this site. Run supabase-setup.sql in the project SQL Editor to enable database access.</p><a class="back-link" href="index.html"><i class="fa-solid fa-arrow-left"></i> Return to Sova</a></div></section>`;
}
function setAuthTab(tab) {
  document.querySelectorAll(".auth-tab, .auth-tabs button").forEach((button) => button.classList.toggle("selected", button.dataset.authTab === tab));
  document.querySelectorAll(".auth-panel").forEach((panel) => { panel.hidden = panel.id !== `auth-${tab}`; });
}
function authErrorMessage(error) {
  if (error.code === "invalid_credentials") return "Email or password is incorrect. Check the admin email shown here or reset the password in Supabase Auth.";
  if (error.code === "email_not_confirmed") return "Confirm this email address in Supabase Auth before signing in.";
  return error.message;
}
async function authAction(action, form) {
  if (!supabaseClient) { toast("Supabase isn’t configured yet. Add the project URL and public anon key first."); return; }
  if (!window.SovaAuth) { toast("The Sova authentication module did not load. Refresh and try again."); return; }
  const data = new FormData(form);
  let result;
  try {
    if (action === "signin") {
      const email = String(data.get("email") || "").trim().toLowerCase();
      if (isAdminRoute && email !== adminEmail) { toast("Only the designated Sova administrator may sign in here."); return; }
      result = await window.SovaAuth.signIn(supabaseClient, email, data.get("password"));
    }
    if (action === "signup") {
      const emailRedirectTo = getAuthRedirectUrl();
      if (!emailRedirectTo) return;
      result = await window.SovaAuth.signUp(supabaseClient, {
        email: String(data.get("email") || "").trim().toLowerCase(),
        password: data.get("password"),
        fullName: String(data.get("name") || "").trim(),
        emailRedirectTo,
      });
    }
  } catch (error) {
    console.error("Supabase authentication request failed.", error);
    toast(error.message || "Supabase authentication could not be reached. Try again.");
    return;
  }
  if (result?.error) { toast(authErrorMessage(result.error)); return; }
  if (action === "signup") { window.SOVA_LOG_ANALYTICS?.("sign_up", { method: "email" }); toast("Check your inbox to confirm your email address."); return; }
  if (result?.data?.session) { authSession = result.data.session; user = userFromAuthUser(result.data.user); closeModal(); render(); toast(`Welcome${user.name ? `, ${user.name.split(" ")[0]}` : ""} ♡`); }
}
function userFromAuthUser(authUser) {
  if (!authUser) return null;
  return {
    id: authUser.id,
    email: authUser.email,
    emailConfirmed: Boolean(authUser.email_confirmed_at || authUser.confirmed_at),
    phone: authUser.phone,
    name: authUser.user_metadata?.full_name || authUser.user_metadata?.name || authUser.email || authUser.phone
  };
}
async function restoreCustomerSession() {
  if (user) return true;
  if (!supabaseClient || !window.SovaAuth) return false;
  try {
    const { data, error } = await window.SovaAuth.getSession(supabaseClient);
    if (error) {
      console.error("Could not restore the signed-in customer session.", error);
      toast(error.message || "Could not verify your sign-in. Please try again.");
      return null;
    }
    authSession = data?.session || authSession;
    const restoredUser = userFromAuthUser(authSession?.user);
    if (!restoredUser) return false;
    user = restoredUser;
    customerProfile = null;
    savedAddresses = [];
    orders = [];
    wishlistId = null;
    render();
    await refreshCloudCatalog();
    return true;
  } catch (error) {
    console.error("Could not restore the signed-in customer session.", error);
    toast(error.message || "Could not verify your sign-in. Please try again.");
    return null;
  }
}
async function sendPasswordReset(email) {
  if (!supabaseClient) { toast("Supabase isn’t configured yet. Add the project URL and public anon key first."); return; }
  if (!window.SovaAuth) { toast("The Sova authentication module did not load. Refresh and try again."); return; }
  const resetEmail = isAdminRoute ? adminEmail : email;
  if (!resetEmail) { toast("Enter your account email first."); return; }
  const redirectTo = getAuthRedirectUrl();
  if (!redirectTo) return;
  try {
    const { error } = await window.SovaAuth.sendPasswordReset(supabaseClient, resetEmail, redirectTo);
    if (error) toast(error.message);
    else toast("If that account exists, a password reset email is on its way.");
  } catch (error) {
    console.error("Could not send a Supabase password reset.", error);
    toast(error.message || "Could not reach Supabase to send the reset email.");
  }
}
async function ensureWishlistId(ownerId = user?.id) {
  if (!ownerId || !supabaseClient) throw new Error("Sign in to save wishlist items to your account.");
  if (wishlistId && ownerId === user?.id) return wishlistId;
  const { data, error } = await supabaseClient.from("wishlists")
    .upsert({ user_id: ownerId }, { onConflict: "user_id" })
    .select("id")
    .single();
  if (error) throw error;
  if (ownerId === user?.id) wishlistId = data.id;
  return data.id;
}
async function saveWishlistItem(productId, shouldSave) {
  const id = await ensureWishlistId();
  const query = supabaseClient.from("wishlist_items");
  const result = shouldSave
    ? await query.upsert({ wishlist_id: id, product_id: productId }, { onConflict: "wishlist_id,product_id", ignoreDuplicates: true })
    : await query.delete().eq("wishlist_id", id).eq("product_id", productId);
  if (result.error) throw result.error;
  wishlistError = "";
}
async function loadAccountWishlist(ownerId = user?.id) {
  const id = await ensureWishlistId(ownerId);
  const { data, error } = await supabaseClient.from("wishlist_items").select("product_id").eq("wishlist_id", id);
  if (error) throw error;
  if (ownerId !== user?.id) return;
  const accountLikes = data.map((row) => row.product_id).filter((productId) => products.some((product) => product.id === productId));
  const guestLikes = !likesOwnerId || likesOwnerId === "guest" || likesOwnerId === ownerId ? likes : [];
  const mergedLikes = [...new Set([...accountLikes, ...guestLikes])].filter((productId) => products.some((product) => product.id === productId));
  const accountLikeSet = new Set(accountLikes);
  const guestItems = mergedLikes.filter((productId) => !accountLikeSet.has(productId));
  if (guestItems.length) {
    const { error: mergeError } = await supabaseClient.from("wishlist_items").upsert(
      guestItems.map((productId) => ({ wishlist_id: id, product_id: productId })),
      { onConflict: "wishlist_id,product_id", ignoreDuplicates: true }
    );
    if (mergeError) throw mergeError;
  }
  if (ownerId !== user?.id) return;
  likes = mergedLikes;
  likesOwnerId = ownerId;
  persist(keys.likes, likes);
  persist(keys.likesOwner, likesOwnerId);
  wishlistError = "";
}
async function refreshCloudCatalog() {
  if (!supabaseClient) return;
  const refreshAccountId = user?.id || null;
  const isCurrentAccount = () => (user?.id || null) === refreshAccountId;
  const isAdmin = hasAdminAccess(user);
  let productQuery = supabaseClient.from("products")
    .select("id,title,brand,category,price,original,tax_rate,admin_rating,image,images,video_urls,tag,description,features,specs,active,sku,status,created_at")
    .order("created_at", { ascending: false });
  if (!isAdmin) productQuery = productQuery.eq("active", true).eq("status", "published");
  let [productResult, categoryResult, reviewResult, couponResult] = await Promise.all([
    productQuery,
    supabaseClient.from("categories").select("*").order("sort_order", { ascending: true }),
    (() => {
      let query = supabaseClient.from("reviews").select("*").order("created_at", { ascending: false });
      return isAdmin ? query : query.eq("approved", true);
    })(),
    (() => {
      let query = supabaseClient.from("coupons").select("*").order("created_at", { ascending: false });
      return isAdmin ? query : query.eq("active", true);
    })()
  ]);
  if (!isCurrentAccount()) return;
  if (productResult.error?.code === "42703" && /brand|tax_rate|admin_rating|sku|status|video_urls/.test(productResult.error.message)) {
    let compatibleQuery = supabaseClient.from("products")
      .select("id,title,category,price,original,image,images,tag,description,features,specs,active,created_at")
      .order("created_at", { ascending: false });
    if (!isAdmin) compatibleQuery = compatibleQuery.eq("active", true);
    productResult = await compatibleQuery;
    if (!isCurrentAccount()) return;
  }
  let promotionQuery = supabaseClient.from("promotions").select("*").order("starts_at", { ascending: true });
  if (!isAdmin) promotionQuery = promotionQuery.eq("enabled", true).lte("starts_at", new Date().toISOString()).gt("ends_at", new Date().toISOString());
  const promotionResult = await promotionQuery;
  if (!isCurrentAccount()) return;
  const carouselResult = await supabaseClient.from("home_carousel").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true });
  if (!isCurrentAccount()) return;
  if (carouselResult.error) {
    carouselError = carouselResult.error.message;
    managedCarouselSlides = [];
    console.error("Could not load homepage carousel slides.", carouselResult.error);
  } else {
    carouselError = "";
    managedCarouselSlides = carouselResult.data.map((row) => ({
      id: row.id, image: row.image_url, alt: row.alt_text, note: row.note,
      sort_order: Number(row.sort_order), active: Boolean(row.active)
    }));
    homeCarouselSlides = managedCarouselSlides.filter((slide) => slide.active);
    if (homeSlide >= homeCarouselSlides.length) homeSlide = 0;
  }
  const [costResult, inventoryResult] = isAdmin ? await Promise.all([
    supabaseClient.from("product_costs").select("product_id,unit_cost"),
    supabaseClient.from("inventory").select("product_id,quantity")
  ]) : [null, null];
  if (!isCurrentAccount()) return;
  const failure = productResult.error || categoryResult.error || reviewResult.error || couponResult.error || promotionResult.error || costResult?.error || inventoryResult?.error;
  if (failure) {
    backendError = failure.message;
    console.error("Could not load Sova catalog from Supabase.", failure);
    if (isAdminRoute) render();
    return;
  }
  backendError = "";
  const productCosts = new Map((costResult?.data || []).map((row) => [row.product_id, Number(row.unit_cost)]));
  const inventoryCounts = new Map((inventoryResult?.data || []).map((row) => [row.product_id, Number(row.quantity)]));
  products = productResult.data.map((row) => ({
    id: row.id, title: row.title, category: row.category, price: Number(row.price),
    original: Number(row.original), cost_price: productCosts.has(row.id) ? productCosts.get(row.id) : null,
    image: row.image, images: row.images || [row.image], video_urls: row.video_urls || [], sku: row.sku || "", status: row.status || (row.active ? "published" : "draft"),
    stock_quantity: inventoryCounts.get(row.id) || 0, tax_rate: Number(row.tax_rate || 0),
    admin_rating: row.admin_rating === null || row.admin_rating === undefined ? null : Number(row.admin_rating),
    brand: row.brand || "", tag: row.tag || "A Sova find", description: row.description || "", features: row.features || [], specs: row.specs || {}
  }));
  categories = categoryResult.data.map((row) => row.name);
  categoryImages = Object.fromEntries(categoryResult.data.map((row) => [row.name, row.image_url || ""]));
  coupons = couponResult.data.filter((row) => !row.allowed_email).map((row) => ({
    code: row.code,
    name: row.name || row.code,
    description: row.description || "",
    discount_percent: Number(row.discount_percent),
    minimum_purchase: Number(row.minimum_purchase || 0),
    active: Boolean(row.active),
    starts_at: row.starts_at || null,
    expires_at: row.expires_at || null
  }));
  couponsList = coupons.filter((coupon) => coupon.active).map((coupon) => coupon.code);
  const sellableProductIds = new Set(productResult.data
    .filter((row) => row.active && (!row.status || row.status === "published"))
    .map((row) => row.id));
  const unavailableQuantity = cart.reduce((total, item) => total + (sellableProductIds.has(item.id) ? 0 : Number(item.qty || 1)), 0);
  if (unavailableQuantity > 0) {
    cart = cart.filter((item) => sellableProductIds.has(item.id));
    persist(keys.cart, cart);
    clearIneligibleCoupon();
    toast("Unavailable items were removed from your bag. Add them again from the current collection.");
  }
  promotions = promotionResult.data;
  reviews = reviewResult.data.map((row) => ({
    id: row.id, productId: row.product_id, name: row.reviewer_name, text: row.body,
    productTitle: products.find((product) => product.id === row.product_id)?.title || row.product_id,
    rating: row.rating, photo: row.photo_url || "", approved: row.approved
  }));
  if (user) {
    const { data: profileRow, error: profileError } = await supabaseClient.from("user_profiles").select("*").eq("id", user.id).maybeSingle();
    if (!isCurrentAccount()) return;
    if (profileError) {
      backendError = profileError.message;
      console.error("Could not load Sova customer profile.", profileError);
      if (isAdminRoute) render();
      return;
    }
    if (profileRow) {
      customerProfile = profileRow;
    } else {
      const { data: newProfile, error: createProfileError } = await supabaseClient.from("user_profiles").insert({
        id: user.id, full_name: user.name || "", email: user.email || "", phone: user.phone || null
      }).select("*").single();
      if (!isCurrentAccount()) return;
      if (createProfileError) {
        backendError = createProfileError.message;
        console.error("Could not create Sova customer profile.", createProfileError);
        if (isAdminRoute) render();
        return;
      }
      customerProfile = newProfile;
    }
    user.name = customerProfile.full_name || user.name || user.email;
    const ownAddressesResult = await supabaseClient.from("addresses").select("*")
      .eq("user_id", user.id)
      .order("is_default", { ascending: false })
      .order("created_at", { ascending: false });
    if (!isCurrentAccount()) return;
    if (ownAddressesResult.error) {
      backendError = ownAddressesResult.error.message;
      console.error("Could not load saved delivery addresses.", ownAddressesResult.error);
      if (isAdminRoute) render();
      return;
    }
    savedAddresses = ownAddressesResult.data;
    try {
      await loadAccountWishlist(refreshAccountId);
      if (!isCurrentAccount()) return;
    } catch (error) {
      if (!isCurrentAccount()) return;
      wishlistError = error.message || "Could not load the saved wishlist.";
      console.error("Could not load the Sova customer wishlist.", error);
    }
    let orderQuery = supabaseClient.from("orders").select("*").order("created_at", { ascending: false });
    if (!isAdmin) orderQuery = orderQuery.eq("user_id", refreshAccountId);
    const { data: orderRows, error: orderError } = await orderQuery;
    if (!isCurrentAccount()) return;
    if (orderError) {
      backendError = orderError.message;
      console.error("Could not load Sova orders from Supabase.", orderError);
      if (isAdminRoute) render();
      return;
    }
    const orderIds = orderRows.map((row) => row.id);
    const lineItemsResult = orderIds.length
      ? await supabaseClient.from("order_items").select("id,order_id,product_id,product_title,sku,variant_snapshot,quantity,original_unit_price,selling_unit_price,discount_total,tax_total").in("order_id", orderIds)
      : { data: [], error: null };
    if (!isCurrentAccount()) return;
    if (lineItemsResult.error) {
      backendError = lineItemsResult.error.message;
      console.error("Could not load Sova order lines.", lineItemsResult.error);
      if (isAdminRoute) render();
      return;
    }
    const itemIds = lineItemsResult.data.map((item) => item.id);
    const itemCostsResult = isAdmin && itemIds.length
      ? await supabaseClient.from("order_item_costs").select("order_item_id,unit_cost").in("order_item_id", itemIds)
      : { data: [], error: null };
    if (!isCurrentAccount()) return;
    if (itemCostsResult.error) {
      backendError = itemCostsResult.error.message;
      console.error("Could not load private Sova order costs.", itemCostsResult.error);
      if (isAdminRoute) render();
      return;
    }
    const itemCosts = new Map(itemCostsResult.data.map((item) => [item.order_item_id, Number(item.unit_cost)]));
    const structuredItemsByOrder = new Map();
    for (const row of lineItemsResult.data) {
      const line = {
        id: row.product_id,
        product_id: row.product_id,
        title: row.product_title,
        sku: row.sku,
        quantity: Number(row.quantity),
        original_unit_price: Number(row.original_unit_price),
        selling_unit_price: Number(row.selling_unit_price),
        unit_price: Number(row.selling_unit_price),
        discount_total: Number(row.discount_total || 0),
        tax_total: Number(row.tax_total || 0),
        category: products.find((product) => product.id === row.product_id)?.category || ""
      };
      if (itemCosts.has(row.id)) line.cost_price = itemCosts.get(row.id);
      const list = structuredItemsByOrder.get(row.order_id) || [];
      list.push(line);
      structuredItemsByOrder.set(row.order_id, list);
    }
    orders = orderRows.map((row) => ({
      id: row.id,
      user_id: row.user_id,
      name: row.address_snapshot?.receiver_name || user.name,
      item: (structuredItemsByOrder.get(row.id) || row.items || []).map((item) => `${item.title || item.product_title || item.product_id}${Number(item.quantity || item.qty || 1) > 1 ? ` × ${Number(item.quantity || item.qty)}` : ""}`).join(", "),
      items: structuredItemsByOrder.get(row.id) || (Array.isArray(row.items) ? row.items : []),
      amount: Number(row.total),
      status: row.status,
      payment_status: row.payment_status,
      payment_method: row.payment_method,
      carrier: row.carrier,
      tracking_number: row.tracking_number,
      tracking_url: row.tracking_url,
      dispatched_at: row.dispatched_at,
      estimated_delivery: row.estimated_delivery,
      delivered_at: row.delivered_at,
      cancelled_at: row.cancelled_at,
      returned_at: row.returned_at,
      subtotal: Number(row.subtotal || row.total),
      discount_total: Number(row.discount_total || 0),
      shipping_fee: Number(row.shipping_fee || 0),
      tax_total: Number(row.tax_total || 0),
      gateway_fee: Number(row.gateway_fee || 0),
      gateway_tax: Number(row.gateway_tax || 0),
      shipping_cost: row.shipping_cost === null ? null : Number(row.shipping_cost || 0),
      refund_total: Number(row.refund_total || 0),
      address_snapshot: row.address_snapshot || {},
      city: row.address_snapshot?.city || "",
      created_at: row.created_at,
      date: new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(row.created_at))
    }));
    if (isAdmin) {
      const [profileResult, addressResult] = await Promise.all([
        supabaseClient.from("user_profiles").select("id,full_name,email,phone,account_status,status_reason,suspended_at").order("created_at", { ascending: false }),
        supabaseClient.from("addresses").select("*").order("created_at", { ascending: false })
      ]);
      if (!isCurrentAccount()) return;
      const customerFailure = profileResult.error || addressResult.error;
      if (customerFailure) {
        backendError = customerFailure.message;
        console.error("Could not load Sova customer records.", customerFailure);
        render();
        return;
      }
      customerProfiles = profileResult.data;
      customerAddresses = addressResult.data;
    }
  } else if (supabaseClient) {
    orders = [];
    savedAddresses = [];
    customerProfile = null;
    wishlistId = null;
    if (likesOwnerId && likesOwnerId !== "guest") {
      likes = [];
      likesOwnerId = "guest";
      persist(keys.likes, likes);
      persist(keys.likesOwner, likesOwnerId);
    }
  }
  render();
}
async function loadAuthProviderStatus() {
  const config = window.SOVA_SUPABASE_CONFIG;
  try {
    const response = await fetch(`${config.url}/auth/v1/settings`, { headers: { apikey: config.anonKey } });
    if (!response.ok) throw new Error(`Supabase auth settings request returned HTTP ${response.status}.`);
    const settings = await response.json();
    authProviderStatus = {
      google: settings.external?.google === true
    };
    const googleButton = document.querySelector('[data-action="google"]');
    if (googleButton) {
      googleButton.disabled = !authProviderStatus.google;
      googleButton.innerHTML = `<i class="fa-brands fa-google"></i> ${authProviderStatus.google ? "Continue with Google" : "Google sign-in · Setup needed"}`;
    }
  } catch (error) {
    authProviderStatus.google = false;
    const googleButton = document.querySelector('[data-action="google"]');
    if (googleButton) {
      googleButton.disabled = true;
      googleButton.title = "Could not verify Google sign-in setup in Supabase";
      googleButton.innerHTML = '<i class="fa-brands fa-google"></i> Google sign-in · Setup needed';
    }
    console.error("Could not check Supabase sign-in provider availability.", error);
  }
}
function cartModal() {
  const lines = cart.map((line) => {
    const p = products.find((item) => item.id === line.id);
    return p ? `<div class="cart-line"><img src="${esc(p.image)}" alt=""><span><b>${esc(p.title)}</b><small>${cash(p.price)} · Qty ${line.qty}</small><button class="underlink" data-action="remove-cart" data-id="${esc(p.id)}">Remove</button></span><strong>${cash(p.price * line.qty)}</strong></div>` : "";
  }).join("");
  const coupon = selectedCoupon();
  const belowCouponMinimum = coupon && cartSubtotal() < Number(coupon.minimum_purchase || 0);
  openModal(`<div class="modal-top"><span class="eyebrow">YOUR LITTLE BAG</span><button class="modal-x" data-action="close">×</button></div><h2>Good choices.</h2>${lines || `<p>Your bag is taking a little breather. <button class="underlink" data-action="close-shop">Find something lovely ↗</button></p>`}${lines ? `<div class="coupon-entry"><form id="coupon-form" class="coupon-form"><input name="code" value="${esc(appliedCoupon)}" placeholder="Coupon code" aria-label="Coupon code"><button class="button button-outline">${appliedCoupon ? "Apply another" : "Apply"}</button></form><button type="button" class="button button-outline" data-action="available-coupons" data-origin="cart-modal">Coupons</button></div>${coupon ? `<div class="cart-total coupon-total"><span>${esc(coupon.name)} (${Number(coupon.discount_percent)}% off)${Number(coupon.minimum_purchase || 0) ? ` · min. ${cash(coupon.minimum_purchase)}` : ""}</span><strong>${belowCouponMinimum ? `Minimum purchase ${cash(coupon.minimum_purchase)} required` : `−${cash(couponDiscount())}`} <button type="button" class="underlink" data-action="remove-coupon">Remove</button></strong></div>` : ""}<div class="cart-total"><span>Subtotal</span><b>${cash(cartSubtotal())}</b></div><div class="cart-total"><span>Total</span><b>${cash(cartTotal())}</b></div><p class="fine-print">Shipping and taxes calculated at checkout.</p><button class="button button-dark full-button" data-action="checkout">Continue to checkout ↗</button>` : ""}`);
}
function couponPickerModal(origin) {
  const available = coupons.filter((coupon) => coupon.active && (!coupon.starts_at || new Date(coupon.starts_at) <= new Date())
    && (!coupon.expires_at || new Date(coupon.expires_at) > new Date()));
  const offers = available.map((coupon) => `<article class="coupon-offer"><div><b>${esc(coupon.name || coupon.code)}</b><p>${esc(coupon.description || "A little something lovely for your order.")}</p><small>${Number(coupon.discount_percent)}% off${Number(coupon.minimum_purchase || 0) ? ` · Minimum purchase ${cash(coupon.minimum_purchase)}` : " · No minimum purchase"}</small></div><button type="button" class="button button-outline" data-action="apply-coupon" data-code="${esc(coupon.code)}" data-origin="${esc(origin)}">Apply ${esc(coupon.name || coupon.code)} coupon</button></article>`).join("");
  openModal(`<div class="modal-top"><span class="eyebrow">A LITTLE SOMETHING EXTRA</span><button class="modal-x" data-action="close">×</button></div><h2>Available coupons.</h2><p>Choose an offer to apply it to your bag.</p><div class="coupon-offer-list">${offers || `<p class="empty-note">There are no active coupons right now.</p>`}</div>`);
}
function couponAdminModal(coupon = null) {
  const editing = Boolean(coupon);
  openWideModal(`<div class="modal-top"><span class="eyebrow">SOVA COUPONS</span><button class="modal-x" data-action="close">×</button></div><h2>${editing ? "Edit coupon." : "Create a coupon."}</h2><form id="admin-coupon-form" data-original-code="${editing ? esc(coupon.code) : ""}"><label>Coupon name<input name="name" maxlength="80" value="${editing ? esc(coupon.name || "") : ""}" placeholder="Diwali coupon" required></label><div class="form-grid"><label>Coupon code<input name="code" maxlength="32" pattern="[A-Za-z0-9_-]+" value="${editing ? esc(coupon.code) : ""}" placeholder="DIWALI20" required></label><label>Discount (%)<input name="discount_percent" type="number" min="1" max="100" step="1" value="${editing ? Number(coupon.discount_percent) : ""}" required></label><label>Minimum purchase (₹)<input name="minimum_purchase" type="number" min="0" step="0.01" value="${editing ? Number(coupon.minimum_purchase || 0) : 0}" required></label></div><label>Reason / offer description<textarea name="description" rows="3" maxlength="300" placeholder="A festive thank-you for your order" required>${editing ? esc(coupon.description || "") : ""}</textarea></label><label class="inline-check"><input name="active" type="checkbox"${!editing || coupon.active ? " checked" : ""}> Make this coupon available to customers</label><button class="button button-dark full-button">${editing ? "Save coupon" : "Create coupon"}</button></form>`);
}
async function applyCouponCode(rawCode, origin = "cart-modal") {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!code) { toast("Enter a coupon code."); return; }
  let coupon = coupons.find((item) => item.code === code) || null;
  if (supabaseClient) {
    const { data, error } = await supabaseClient.from("coupons")
      .select("code,name,description,discount_percent,minimum_purchase,active,starts_at,expires_at")
      .eq("code", code)
      .maybeSingle();
    if (error) {
      const schemaIsOutdated = /column .* does not exist|schema cache/i.test(error.message || "");
      toast(schemaIsOutdated
        ? "Coupon setup is incomplete. Run the latest supabase-setup.sql in the Supabase SQL Editor."
        : `Could not validate this coupon: ${error.message}`);
      return;
    }
    coupon = data;
  }
  const now = new Date();
  if (!coupon || !coupon.active || (coupon.starts_at && new Date(coupon.starts_at) > now)
    || (coupon.expires_at && new Date(coupon.expires_at) <= now)) {
    toast("That coupon is not active or available.");
    return;
  }
  const minimum = Number(coupon.minimum_purchase || 0);
  if (cartSubtotal() < minimum) {
    toast(`Minimum purchase of ${cash(minimum)} is required to apply this coupon.`);
    return;
  }
  appliedCoupon = coupon.code;
  if (origin === "bag-page") {
    closeModal();
    render();
  } else {
    cartModal();
  }
  toast(`${coupon.name || coupon.code} applied — ${Number(coupon.discount_percent)}% off.`);
}
function checkoutModal() {
  if (!user) { closeModal(); loginModal(); toast("Sign in to continue to checkout. Your bag is saved here."); return; }
  const defaultAddress = savedAddresses.find((address) => address.is_default) || savedAddresses[0];
  const hasSavedAddresses = savedAddresses.length > 0;
  const savedAddressCards = savedAddresses.map((address) => `<label class="checkout-address-card"><input type="radio" name="savedAddress" value="${esc(address.id)}"${String(defaultAddress?.id) === String(address.id) ? " checked" : ""} required><span class="checkout-address-copy"><span class="checkout-address-heading"><strong>${esc(address.receiver_name)}</strong><span class="checkout-address-tags"><span class="checkout-address-type">${esc(address.address_type || "Home")}</span>${address.is_default ? `<span class="checkout-address-default">Default</span>` : ""}</span></span><span>${esc(profileAddressText(address))}</span><span class="checkout-address-phone"><i class="fa-solid fa-phone" aria-hidden="true"></i> ${esc(address.phone)}${address.alternate_phone ? ` · Alternate: ${esc(address.alternate_phone)}` : ""}</span></span></label>`).join("");
  openModal(`<div class="modal-top"><span class="eyebrow">DELIVERY DETAILS</span><button class="modal-x" data-action="close" aria-label="Close delivery details">×</button></div><h2>${hasSavedAddresses ? "Choose a delivery address" : "Add a delivery address"}</h2><p class="checkout-intro">${hasSavedAddresses ? "Select where you’d like your order delivered, or add another address." : "Add the address where you’d like your order delivered."}</p><form id="address-form">${hasSavedAddresses ? `<fieldset id="saved-address-options" class="checkout-address-options"><legend>Your saved addresses</legend>${savedAddressCards}<button type="button" class="checkout-add-address" data-action="add-checkout-address"><span class="checkout-add-icon" aria-hidden="true">+</span><span><strong>Add a new address</strong><small>Deliver to a different place</small></span></button></fieldset>` : ""}<fieldset id="new-address-fields" class="form-grid"${hasSavedAddresses ? " hidden disabled" : ""}><div class="checkout-new-address-intro wide"><strong>New delivery address</strong><span>Enter the complete address for a smooth delivery.</span></div><label class="wide">Receiver’s name<input name="receiver" value="${esc(user.name)}" autocomplete="name" required></label><label>Phone number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label><label>Alternate phone<input name="alternate" type="tel" inputmode="tel" autocomplete="tel-national"></label><label class="wide">House / flat, street<input name="street" autocomplete="address-line1" required></label><label class="wide">Landmark<input name="landmark" autocomplete="off"></label><label>City / town<input name="city" autocomplete="address-level2" required></label><label>District<input name="district" autocomplete="address-level3" required></label><label>State<input name="state" autocomplete="address-level1" required></label><label>PIN code<input name="pin" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="postal-code" required></label><label>Address type<select name="addressType"><option>Home</option><option>Work</option><option>Other</option></select></label><label class="wide">Delivery instructions<textarea name="instructions" rows="2" autocomplete="off"></textarea></label><label class="inline-check wide"><input name="isDefault" type="checkbox"> Make this my default address</label></fieldset>${hasSavedAddresses ? `<button type="button" class="checkout-back-to-addresses" data-action="choose-saved-address" hidden>← Choose a saved address</button>` : ""}<button class="button button-dark full-button">Continue to payment ↗</button></form><small class="fine-print">${supabaseClient ? "Your selected address is private to your account. Payment will be verified securely by Razorpay." : "Address details are not sent to a server in preview mode."}</small>`);
  if (defaultAddress) setCheckoutAddressFields(defaultAddress);
  else setCheckoutAddressFields(null);
  setCheckoutAddressMode(!hasSavedAddresses);
}
function setCheckoutAddressFields(address, preserveValues = false) {
  const fields = document.getElementById("new-address-fields");
  const form = document.getElementById("address-form");
  if (!fields || !form) return;
  const values = {
    receiver: address?.receiver_name || user?.name || "",
    phone: address?.phone || "",
    alternate: address?.alternate_phone || "",
    street: address?.house_street || "",
    landmark: address?.landmark || "",
    city: address?.city || "",
    district: address?.district || "",
    state: address?.state || "",
    pin: address?.pin_code || "",
    instructions: address?.delivery_instructions || ""
  };
  Object.entries(values).forEach(([name, value]) => {
    const control = form.elements.namedItem(name);
    if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
      if (!preserveValues) control.value = value;
      control.readOnly = Boolean(address);
    } else {
      console.error(`Checkout address field "${name}" is missing or invalid.`);
    }
  });
  const addressType = form.elements.namedItem("addressType");
  if (addressType instanceof HTMLSelectElement) {
    if (!preserveValues) addressType.value = address?.address_type || "Home";
    addressType.disabled = Boolean(address);
  } else {
    console.error("Checkout address type field is missing or invalid.");
  }
  const isDefault = form.elements.namedItem("isDefault");
  if (isDefault instanceof HTMLInputElement) {
    if (!preserveValues) isDefault.checked = false;
    isDefault.disabled = Boolean(address);
  } else {
    console.error("Checkout default-address field is missing or invalid.");
  }
  fields.setAttribute("aria-disabled", String(Boolean(address)));
}
function setCheckoutAddressMode(showNewAddress) {
  const savedOptions = document.getElementById("saved-address-options");
  const fields = document.getElementById("new-address-fields");
  const addButton = document.querySelector('[data-action="add-checkout-address"]');
  const backButton = document.querySelector('[data-action="choose-saved-address"]');
  if (!fields) return;
  const showForm = !savedAddresses.length || showNewAddress;
  if (savedOptions) {
    savedOptions.hidden = showForm;
    savedOptions.disabled = showForm;
  }
  fields.hidden = !showForm;
  fields.disabled = !showForm;
  if (addButton) addButton.hidden = showForm;
  if (backButton) backButton.hidden = !showForm || !savedAddresses.length;
  if (showForm) {
    const hasDraft = fields.dataset.hasDraft === "true";
    setCheckoutAddressFields(null, hasDraft);
    fields.dataset.hasDraft = "true";
    fields.querySelector('input[name="receiver"]')?.focus();
  }
}
function paymentModal(address) {
  pendingCheckoutAddress = address;
  openModal(`<div class="modal-top"><span class="eyebrow">ONE LAST LITTLE THING</span><button class="modal-x" data-action="close">×</button></div><h2>Choose how to pay.</h2><p>Delivering to ${esc(address.receiver)} · ${esc(address.city)}, ${esc(address.state)} ${esc(address.pin)}</p><form id="payment-form">${supabaseClient ? `<div class="payment-choice"><i class="fa-solid fa-lock"></i> Secure UPI, card and other payments via Razorpay</div><div class="cart-total"><span>Items total before final shipping and tax</span><b>${cash(cartTotal())}</b></div><button type="submit" class="button button-dark full-button">Continue to Razorpay Checkout ↗</button><small class="fine-print">Final amount is calculated securely at checkout.</small>` : `<label class="payment-choice"><input type="radio" name="method" value="UPI" checked> UPI <small>GPay, PhonePe, Paytm</small></label><label class="payment-choice"><input type="radio" name="method" value="Card"> Credit / debit card</label><label class="payment-choice"><input type="radio" name="method" value="COD"> Cash on delivery</label><div class="cart-total"><span>Order total</span><b>${cash(cartTotal())}</b></div><button class="button button-dark full-button">Place demo order ↗</button><small class="fine-print">Preview only; no payment will be taken.</small>`}</form>`);
}
async function startRazorpayQrPayment(button) {
  if (!supabaseClient || !pendingCheckoutAddress?.id) {
    toast("Sign in and select a saved delivery address before creating a payment QR.");
    return;
  }
  const config = window.SOVA_SUPABASE_CONFIG;
  const { data: sessionResult, error: sessionError } = await supabaseClient.auth.getSession();
  if (sessionError || !sessionResult.session?.access_token) {
    toast(sessionError?.message || "Your session has expired. Sign in again.");
    return;
  }
  button.disabled = true;
  const originalText = button.textContent;
  const creationId = ++qrCreationId;
  button.textContent = "Creating secure payment QR…";
  const invoke = async (payload, keepalive = false) => {
    const response = await fetch(`${config.url}/functions/v1/razorpay-checkout`, {
      method: "POST",
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${sessionResult.session.access_token}`,
        "Content-Type": "application/json"
      },
      keepalive,
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not create the payment QR.");
    return result;
  };
  try {
    const qr = await invoke({
      action: "create-upi-qr",
      addressId: pendingCheckoutAddress.id,
      couponCode: appliedCoupon || null,
      lines: cart.map((line) => ({ product_id: line.id, quantity: line.qty }))
    });
    if (creationId !== qrCreationId) {
      await invoke({ action: "cancel-upi-qr", orderId: qr.orderId });
      return;
    }
    activeQrPayment = { orderId: qr.orderId, invoke };
    openModal(`<div class="modal-top"><span class="eyebrow">SECURE RAZORPAY UPI</span><button class="modal-x" data-action="close" aria-label="Cancel payment">×</button></div><h2>Scan to pay ${cash(Number(qr.amount))}.</h2><p>Order ${esc(qr.orderId)} · This payment window is available for 2 minutes. Complete payment in your UPI app.</p><div class="upi-qr-panel"><img src="${esc(qr.imageUrl)}" alt="Razorpay UPI payment QR code"><a class="underlink" href="${esc(qr.shortUrl)}" target="_blank" rel="noopener noreferrer">Open Razorpay payment link ↗</a></div><p id="upi-qr-status" class="notice" role="status">Waiting for Razorpay to confirm your payment… Keep this window open.</p><button type="button" class="button button-outline full-button" data-action="cancel-upi-qr">Cancel payment</button>`);
    const checkPayment = async () => {
      try {
        const status = await invoke({ action: "check-upi-qr", orderId: qr.orderId });
        if (!status.paid) {
          if (["Expired", "Failed", "Cancelled"].includes(status.status)) {
            if (qrPaymentPollTimer) clearInterval(qrPaymentPollTimer);
            if (qrPaymentExpiryTimer) clearTimeout(qrPaymentExpiryTimer);
            qrPaymentPollTimer = null;
            qrPaymentExpiryTimer = null;
            const statusMessage = document.getElementById("upi-qr-status");
            if (statusMessage) statusMessage.textContent = "This payment request expired. Close this window and start checkout again.";
          }
          return;
        }
        if (qrPaymentPollTimer) clearInterval(qrPaymentPollTimer);
        qrPaymentPollTimer = null;
        activeQrPayment = null;
        cart = [];
        appliedCoupon = "";
        persist(keys.cart, cart);
        closeModal();
        await refreshCloudCatalog();
        toast(`Payment received. Order ${qr.orderId} is confirmed.`);
      } catch (error) {
        const status = document.getElementById("upi-qr-status");
        if (status) status.textContent = error.message || "Payment confirmation is temporarily unavailable; check your orders before paying again.";
      }
    };
    qrPaymentPollTimer = setInterval(checkPayment, 5000);
    qrPaymentExpiryTimer = setTimeout(async () => {
      if (qrPaymentPollTimer) clearInterval(qrPaymentPollTimer);
      qrPaymentPollTimer = null;
      qrPaymentExpiryTimer = null;
      const status = document.getElementById("upi-qr-status");
      const activePayment = activeQrPayment;
      if (!activePayment) return;
      if (status) status.textContent = "Closing this payment request…";
      try {
        const result = await activePayment.invoke({ action: "expire-upi-qr", orderId: activePayment.orderId });
        if (activeQrPayment === activePayment) activeQrPayment = null;
        if (result.paid) {
          cart = [];
          appliedCoupon = "";
          persist(keys.cart, cart);
          closeModal();
          await refreshCloudCatalog();
          toast(`Payment received. Order ${activePayment.orderId} is confirmed.`);
          return;
        }
        const qrPanel = document.querySelector(".upi-qr-panel");
        if (qrPanel) qrPanel.style.display = "none";
        if (status) status.textContent = "This payment request expired and was recorded. Check My Orders for its status.";
      } catch (error) {
        console.error("Could not expire the UPI QR payment.", error);
        if (status) status.textContent = error.message || "Could not confirm expiry. Cancel the payment or check My Orders before trying again.";
      }
    }, 2 * 60 * 1000);
    await checkPayment();
  } catch (error) {
    console.error("Could not start Razorpay UPI QR payment.", error);
    if (creationId !== qrCreationId) return;
    toast(error.message || "Could not create the payment QR.");
    button.disabled = false;
    button.textContent = originalText;
  }
}
async function startRazorpayCheckout(button) {
  if (!supabaseClient || !authSession?.access_token || !pendingCheckoutAddress?.id) {
    toast("Sign in and select a saved delivery address before paying.");
    return;
  }
  const config = window.SOVA_SUPABASE_CONFIG;
  const { data: sessionResult, error: sessionError } = await supabaseClient.auth.getSession();
  if (sessionError || !sessionResult.session?.access_token) {
    toast(sessionError?.message || "Your session has expired. Sign in again.");
    return;
  }
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Preparing secure payment…";
  const invoke = async (payload) => {
    let response;
    try {
      response = await fetch(`${config.url}/functions/v1/razorpay-checkout`, {
        method: "POST",
        headers: {
          apikey: config.anonKey,
          Authorization: `Bearer ${sessionResult.session.access_token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
    } catch {
      throw new Error(payload.action === "verify-payment"
        ? "Could not reach the payment service to verify checkout. If you completed payment, do not pay again; contact support to verify your order."
        : "Could not reach the payment service, so checkout did not start. Please contact support.");
    }
    const result = await response.json();
    if (!response.ok) {
      const message = result.error || result.message;
      throw new Error(response.status === 404 && /function was not found/i.test(message || "")
        ? "Razorpay checkout service is not deployed. Please contact support."
        : message || "Secure checkout failed.");
    }
    return result;
  };
  try {
    const order = await invoke({
      action: "create-order",
      addressId: pendingCheckoutAddress.id,
      couponCode: appliedCoupon || null,
      lines: cart.map((line) => ({ product_id: line.id, quantity: line.qty }))
    });
    if (!window.Razorpay) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = resolve;
        script.onerror = () => reject(new Error("Could not load the secure Razorpay checkout."));
        document.head.appendChild(script);
      });
    }
    if (!window.Razorpay) throw new Error("Razorpay Checkout did not load. Please try again.");
    const checkout = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: "Sova",
      description: `Order ${order.orderId}`,
      order_id: order.providerOrderId,
      prefill: { name: pendingCheckoutAddress.receiver, email: user.email, contact: pendingCheckoutAddress.phone },
      notes: { sova_order_id: order.orderId },
      theme: { color: "#292820" },
      handler: async (paymentResult) => {
        try {
          await invoke({
            action: "verify-payment",
            orderId: order.orderId,
            providerOrderId: paymentResult.razorpay_order_id,
            providerPaymentId: paymentResult.razorpay_payment_id,
            signature: paymentResult.razorpay_signature
          });
          cart = [];
          appliedCoupon = "";
          persist(keys.cart, cart);
          closeModal();
          await refreshCloudCatalog();
          toast(`Payment received. Order ${order.orderId} is confirmed.`);
        } catch (error) {
          console.error("Secure payment verification failed.", error);
          toast(error.message || "Payment verification failed. Do not retry until you check your order.");
        }
      },
      modal: {
        ondismiss: () => toast("Payment was not completed. Your order reservation will expire automatically.")
      }
    });
    checkout.on("payment.failed", (paymentFailure) => {
      const message = paymentFailure.error?.description || "Razorpay could not complete the payment.";
      console.error("Razorpay payment failed.", paymentFailure.error);
      toast(message);
    });
    checkout.open();
  } catch (error) {
    console.error("Could not start secure checkout.", error);
    toast(error.message || "Could not start secure checkout.");
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}
function productModal(product) {
  const editing = Boolean(product);
  openWideModal(`<div class="modal-top"><span class="eyebrow">${editing ? "EDIT YOUR FIND" : "ADD A NEW FIND"}</span><button class="modal-x" data-action="close">×</button></div><h2>${editing ? "A little refresh." : "Something lovely."}</h2><form id="product-form" data-id="${editing ? esc(product.id) : ""}"><label>Product name<input name="title" value="${editing ? esc(product.title) : ""}" required></label><div class="form-grid"><label>Brand / maker<input name="brand" value="${editing ? esc(product.brand || "") : ""}" placeholder="Use only labels you are authorized to sell"></label><label>Category<select name="category">${categories.map((c) => `<option${editing && product.category === c ? " selected" : ""}>${esc(c)}</option>`).join("")}</select></label><label>SKU<input name="sku" value="${editing ? esc(product.sku || "") : ""}"></label><label>Sale price (₹)<input name="price" type="number" min="1" step="0.01" value="${editing ? product.price : ""}" required></label><label>Original price / MRP (₹)<input name="original" type="number" min="1" step="0.01" value="${editing ? product.original : ""}" required></label><label>Cost price (admin only, ₹)<input name="costPrice" type="number" min="0" step="0.01" value="${editing && product.cost_price !== null && product.cost_price !== undefined ? product.cost_price : ""}"></label><label>Tax rate (%)<input name="taxRate" type="number" min="0" max="100" step="0.01" value="${editing ? Number(product.tax_rate || 0) : 0}" required></label><label>Admin rating (optional, 4.5–5)<input name="adminRating" type="number" min="4.5" max="5" step="0.1" value="${editing && product.admin_rating !== null && product.admin_rating !== undefined ? product.admin_rating : ""}"></label><label>Stock quantity<input name="stock" type="number" min="0" step="1" value="${editing ? Number(product.stock_quantity || 0) : 0}" required></label><label>Product status<select name="status"><option value="draft"${editing && product.status === "draft" ? " selected" : ""}>Draft</option><option value="published"${!editing || product.status !== "draft" ? " selected" : ""}>Published</option></select></label><label>Label<input name="tag" value="${editing ? esc(product.tag) : ""}" placeholder="Just for you"></label></div><label>Short description<textarea name="description" rows="2">${editing ? esc(product.description || "") : ""}</textarea></label><label>Features (one per line)<textarea name="features" rows="3">${editing && product.features ? esc(product.features.join("\n")) : ""}</textarea></label><label>Specifications (one “name: value” per line)<textarea name="specs" rows="3">${editing && product.specs ? esc(Object.entries(product.specs).map(([key, value]) => `${key}: ${value}`).join("\n")) : ""}</textarea></label><label>Product image URL<input name="image" type="url" value="${editing ? esc(product.image) : ""}" placeholder="https://…"></label><label>Or upload product photos (Supabase connection required)<input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple></label><div class="product-video-fields"><span class="eyebrow">ADD PRODUCT VIDEO (OPTIONAL)</span><label>Product video URL(s), one per line<textarea name="videoUrls" rows="2" placeholder="https://…">${editing && product.video_urls ? esc(product.video_urls.join("\n")) : ""}</textarea></label><label>Or upload videos (MP4, WebM or MOV; up to 50 MB each)<input name="videos" type="file" accept="video/mp4,video/webm,video/quicktime" multiple></label></div><label>Additional image URLs, comma-separated<textarea name="images" rows="2" placeholder="https://…">${editing && product.images ? esc(product.images.slice(1).join(", ")) : ""}</textarea></label><button class="button button-dark full-button">${editing ? "Save changes" : "Add to collection"} ↗</button></form>`);
}
function productImageStoragePath(imageUrl, productId) {
  try {
    const projectUrl = new URL(window.SOVA_SUPABASE_CONFIG.url);
    const photoUrl = new URL(imageUrl);
    const prefix = "/storage/v1/object/public/product-images/";
    if (photoUrl.origin !== projectUrl.origin || !photoUrl.pathname.startsWith(prefix)) return null;
    const pathParts = photoUrl.pathname.slice(prefix.length).split("/").map(decodeURIComponent);
    if (pathParts.length !== 2 || pathParts[0] !== productId || !pathParts[1] || [".", ".."].includes(pathParts[1])) return null;
    return pathParts.join("/");
  } catch {
    return null;
  }
}
function promotionModal(promotion = null) {
  const editing = Boolean(promotion);
  const dateValue = (value) => value ? new Date(value).toISOString().slice(0, 16) : "";
  openWideModal(`<div class="modal-top"><span class="eyebrow">PROMOTION SCHEDULING</span><button class="modal-x" data-action="close">×</button></div><h2>${editing ? "Edit promotion." : "Add a festival banner."}</h2><form id="promotion-form" data-id="${editing ? esc(promotion.id) : ""}"><label>Festival / campaign name<input name="festival" value="${editing ? esc(promotion.festival_name) : ""}" required></label><label>Offer text<input name="offer" value="${editing ? esc(promotion.offer_text) : ""}" required></label><label>Discount code<select name="coupon"><option value="">No coupon</option>${couponsList.map((coupon) => `<option value="${esc(coupon)}"${editing && promotion.discount_code === coupon ? " selected" : ""}>${esc(coupon)}</option>`).join("")}</select></label><label>Banner image URL<input name="imageUrl" type="url" value="${editing ? esc(promotion.image_url || "") : ""}"></label><label>Or upload banner image<input name="imageFile" type="file" accept="image/jpeg,image/png,image/webp"></label><label>Sticker image URL<input name="stickerUrl" type="url" value="${editing ? esc(promotion.sticker_url || "") : ""}"></label><label>Or upload sticker<input name="stickerFile" type="file" accept="image/jpeg,image/png,image/webp"></label><div class="form-grid"><label>Starts<input name="starts" type="datetime-local" value="${editing ? dateValue(promotion.starts_at) : ""}" required></label><label>Ends<input name="ends" type="datetime-local" value="${editing ? dateValue(promotion.ends_at) : ""}" required></label></div><label>Marquee text<input name="marquee" value="${editing ? esc(promotion.marquee_text || "") : ""}"></label><label class="inline-check"><input name="enabled" type="checkbox"${editing && promotion.enabled ? " checked" : ""}> Enable banner during its schedule</label><button class="button button-dark full-button">${editing ? "Save promotion" : "Create promotion"}</button></form>`);
}
function trackResult(query) {
  const trackingQuery = String(query || "").trim().toLowerCase();
  const found = orders.find((order) => String(order.id || "").toLowerCase() === trackingQuery
    || String(order.tracking_number || "").toLowerCase() === trackingQuery);
  if (!found) return `<div class="notice">We couldn’t find that order. Check the number from your confirmation email and try again.</div>`;
  const trackingLink = /^https?:\/\//i.test(found.tracking_url || "") ? `<a class="button button-outline" href="${esc(found.tracking_url)}" target="_blank" rel="noopener noreferrer">Open ${esc(found.carrier || "carrier")} tracking ↗</a>` : "";
  return `<div class="tracking-card"><div><span class="eyebrow">${esc(found.id)}</span><h3>${esc(found.item)}</h3><p>For ${esc(found.name)} · ${esc(found.city)}</p></div><span class="status-pill">${esc(found.status)}</span></div><div class="tracking-facts"><p><b>Carrier</b><span>${esc(found.carrier || "Not assigned")}</span></p><p><b>Tracking number</b><span>${esc(found.tracking_number || "Not assigned")}</span></p><p><b>Dispatched</b><span>${esc(found.dispatched_at ? new Date(found.dispatched_at).toLocaleString("en-IN") : "Not dispatched")}</span></p><p><b>Estimated delivery</b><span>${esc(found.estimated_delivery || "Not available")}</span></p></div>${trackingLink}<small class="fine-print">Carrier status and delivery dates appear when updated by Sova or the carrier connection.</small>`;
}
async function requestTrackCourierTracking(reference, courier = "") {
  const { data, error } = await supabaseClient.functions.invoke("trackcourier-tracking", {
    body: { tracking: reference, courier }
  });
  if (error) {
    let message = error.message || "TrackCourier tracking failed.";
    if (error.context instanceof Response) {
      try {
        const responseBody = await error.context.clone().json();
        if (responseBody?.error) message = responseBody.error;
      } catch {
        // Use the function error message when the response body is not JSON.
      }
    }
    throw new Error(message);
  }
  if (!data || typeof data !== "object") throw new Error("TrackCourier returned an invalid tracking response.");
  return data;
}
function trackCourierTrackingResult(result) {
  const events = Array.isArray(result.events) ? result.events : [];
  const status = result.status ? esc(result.status) : result.hasScans ? "Status not provided" : "No scans yet";
  const eventRows = events.map((event) => {
    const timestamp = new Date(event.occurredAt);
    const dateText = Number.isFinite(timestamp.getTime()) ? timestamp.toLocaleString("en-IN") : String(event.occurredAt || "");
    return `<li class="tracking-event"><span><b>${esc(event.description)}</b>${event.location ? `<small>${esc(event.location)}</small>` : ""}</span><time>${esc(dateText)}</time></li>`;
  }).join("");
  const trackingLink = /^https:\/\//i.test(result.trackingUrl || "")
    ? `<a class="button button-outline" href="${esc(result.trackingUrl)}" target="_blank" rel="noopener noreferrer">Open carrier tracking ↗</a>`
    : "";
  return `<div class="tracking-card"><div><span class="eyebrow">AWB ${esc(result.trackingNumber || "not assigned")}</span><h3>${status}</h3><p>${esc(result.carrier || "Carrier information unavailable")}</p></div><span class="status-pill">${status}</span></div><div class="tracking-facts"><p><b>Tracking number</b><span>${esc(result.trackingNumber || "Not assigned")}</span></p><p><b>Estimated delivery</b><span>${esc(result.estimatedDelivery || "Not available")}</span></p></div>${result.message ? `<p class="notice">${esc(result.message)}</p>` : ""}${eventRows ? `<h4>Carrier scans</h4><ol class="tracking-event-list">${eventRows}</ol>` : `<p class="fine-print">No carrier scan events have been reported yet.</p>`}${trackingLink}`;
}
function changePage(page) {
  currentPage = page;
  if (page === "Shop") { shopCategory = "All"; shopBrand = "All"; shopSort = "featured"; shopQuery = ""; shopFiltersOpen = false; }
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("pointerdown", (event) => {
  if ((event.pointerType === "mouse" && event.button !== 0) || !(event.target instanceof Element)) return;
  if (!event.target.closest(".hero-image") || event.target.closest("button")) return;
  heroSwipeStart = { x: event.clientX, y: event.clientY };
});
document.addEventListener("pointerup", (event) => {
  if (!heroSwipeStart) return;
  const deltaX = event.clientX - heroSwipeStart.x;
  const deltaY = event.clientY - heroSwipeStart.y;
  heroSwipeStart = null;
  if (currentPage !== "Home" || Math.abs(deltaX) < 48 || Math.abs(deltaY) > 70) return;
  setHomeSlide(homeSlide + (deltaX < 0 ? 1 : -1));
});
document.addEventListener("pointercancel", () => { heroSwipeStart = null; });
document.addEventListener("click", async (event) => {
  const productTrigger = event.target.closest('[data-action="product"]');
  if (productTrigger) {
    selectedProductId = productTrigger.dataset.id;
    currentPage = "Product";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const galleryTrigger = event.target.closest("[data-action^='gallery-']");
  if (galleryTrigger) {
    const product = products.find((item) => item.id === galleryTrigger.dataset.id);
    if (!product) return;
    const mediaCount = (product.images?.length || 1) + (product.video_urls?.length || 0);
    const current = photoIndexes[product.id] || 0;
    photoIndexes[product.id] = galleryTrigger.dataset.action === "gallery-next" ? (current + 1) % mediaCount : (current - 1 + mediaCount) % mediaCount;
    render();
    return;
  }
  if (event.target.closest('[data-action="back-shop"]')) {
    currentPage = "Home";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (event.target.closest('[data-action="reviews-scroll"]')) {
    document.getElementById("product-reviews")?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (event.target.closest('[data-action="write-review"]')) {
    if (!user) { loginModal(); return; }
    document.querySelector("#product-reviews .review-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    document.querySelector("#product-reviews .review-form textarea")?.focus();
    return;
  }
  if (event.target.closest('[data-action="copy-coupon"]')) {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText("FIRSTSOVA").then(() => toast("FIRSTSOVA copied — 10% off your first order."), () => toast("Use coupon code FIRSTSOVA at checkout."));
    else toast("Use coupon code FIRSTSOVA at checkout.");
    return;
  }
  if (event.target.closest('[data-action="check-pin"]')) {
    const pin = document.getElementById("pin-check")?.value.trim() || "";
    toast(/^\d{6}$/.test(pin) ? "PIN format looks good. Live serviceability needs a shipping API." : "Enter a valid 6-digit PIN code.");
    return;
  }
  const page = event.target.closest("[data-page]");
  if (page) { event.preventDefault(); adminMode = false; changePage(page.dataset.page); return; }
  const category = event.target.closest("[data-category]");
  if (category) { adminMode = false; shopCategory = category.dataset.category; shopQuery = ""; shopBrand = "All"; shopSort = "featured"; shopFiltersOpen = false; currentPage = "Shop"; render(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  const adminPage = event.target.closest("[data-admin-page]");
  if (adminPage) { currentPage = adminPage.dataset.adminPage === "Home" ? "AdminHome" : `Admin${adminPage.dataset.adminPage}`; render(); return; }
  const adminTab = event.target.closest("[data-admin-tab]");
  if (adminTab) {
    if (["Products", "Categories", "Coupons"].includes(adminTab.dataset.adminTab)) adminItemTab = adminTab.dataset.adminTab;
    else adminCustomerTab = adminTab.dataset.adminTab;
    render();
    return;
  }
  const button = event.target.closest("[data-action]");
  const authTab = event.target.closest("[data-auth-tab]");
  if (authTab) { setAuthTab(authTab.dataset.authTab); return; }
  if (!button) return;
  const action = button.dataset.action;
  if (action === "hero-prev") { setHomeSlide(homeSlide - 1); return; }
  if (action === "hero-next") { setHomeSlide(homeSlide + 1); return; }
  if (action === "hero-slide") { setHomeSlide(Number(button.dataset.index)); return; }
  if (action === "rail-scroll") {
    const rail = document.getElementById(button.dataset.target);
    if (rail) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      rail.scrollBy({ left: rail.clientWidth * 0.8 * Number(button.dataset.direction), behavior: reducedMotion ? "auto" : "smooth" });
    }
    return;
  }
  if (action === "like") {
    const productId = button.dataset.id;
    const shouldSave = !likes.includes(productId);
    if (user && supabaseClient) {
      try {
        await saveWishlistItem(productId, shouldSave);
      } catch (error) {
        wishlistError = error.message || "Could not update the saved wishlist.";
        console.error("Could not update the customer wishlist.", error);
        toast(wishlistError);
        return;
      }
    }
    likes = shouldSave ? [...likes, productId] : likes.filter((id) => id !== productId);
    persist(keys.likes, likes); render(); toast(likes.includes(button.dataset.id) ? "Saved to your wishlist ♡" : "Removed from your wishlist."); return;
  }
  if (action === "share-product") { await shareProduct(button.dataset.id); return; }
  if (action === "photo") { photoIndexes[button.dataset.id] = Number(button.dataset.index); render(); return; }
  if (action === "add-cart") {
    const line = cart.find((item) => item.id === button.dataset.id);
    if (line) line.qty += 1; else cart.push({ id: button.dataset.id, qty: 1 });
    const couponCleared = clearIneligibleCoupon();
    persist(keys.cart, cart); render();
    toast(couponCleared ? "The coupon was removed because your bag no longer meets its minimum purchase." : "A lovely choice — added to your bag.");
    return;
  }
  if (action === "cart") { cartModal(); return; }
  if (action === "wishlist") { changePage("Wishlist"); return; }
  if (action === "login" || action === "profile") {
    const restored = await restoreCustomerSession();
    if (restored === null) return;
    if (!restored) { loginModal(); return; }
    changePage("Profile");
    return;
  }
  if (action === "edit-profile-address") {
    editingAddressId = button.dataset.id;
    addressFormOpen = true;
    changePage("ProfileDetails");
    document.querySelector(".profile-address-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (action === "toggle-address-form") {
    if (editingAddressId) editingAddressId = "";
    addressFormOpen = !addressFormOpen;
    render();
    return;
  }
  if (action === "close-address-form") {
    editingAddressId = "";
    addressFormOpen = false;
    render();
    return;
  }
  if (action === "cancel-address-edit") {
    editingAddressId = "";
    addressFormOpen = false;
    render();
    return;
  }
  if (action === "delete-profile-address") {
    if (!user || !supabaseClient) { toast("Sign in to manage your saved addresses."); return; }
    const { error } = await supabaseClient.from("addresses").delete()
      .eq("id", button.dataset.id)
      .eq("user_id", user.id);
    if (error) { toast(`Could not remove this address: ${error.message}`); return; }
    savedAddresses = savedAddresses.filter((address) => address.id !== button.dataset.id);
    if (editingAddressId === button.dataset.id) {
      editingAddressId = "";
      addressFormOpen = false;
    }
    render();
    toast("Saved address removed.");
    return;
  }
  if (action === "admin") { adminMode = true; currentPage = "AdminHome"; render(); return; }
  if (action === "auth-tab") { setAuthTab(button.dataset.authTab); return; }
  if (action === "reset-password") { const email = document.querySelector('#auth-signin input[name="email"]')?.value.trim(); sendPasswordReset(email); return; }
  if (action === "admin-reset") { sendPasswordReset(document.querySelector('#admin-login-form input[name="email"]')?.value.trim() || adminEmail); return; }
  if (action === "admin-signout") {
    if (supabaseClient) window.SovaAuth.signOut(supabaseClient).then(({ error }) => { if (error) toast(error.message); else { user = null; authSession = null; render(); } });
    return;
  }
  if (action === "team-admin-refresh") {
    teamAdminData.loaded = false;
    await loadTeamAdminData();
    return;
  }
  if (action === "team-staff-toggle") {
    if (!hasAdminAccess(user) || !supabaseClient) { toast("Administrator access is required to manage team access."); return; }
    const active = button.dataset.active === "true";
    const { error } = await supabaseClient.from("team_staff")
      .update({ active, updated_at: new Date().toISOString() })
      .eq("email", button.dataset.email);
    if (error) { toast(`Could not update team access: ${error.message}`); return; }
    teamAdminData.loaded = false;
    await loadTeamAdminData();
    toast(active ? "Team access restored." : "Team access paused.");
    return;
  }
  if (action === "order-detail") {
    const order = orders.find((row) => row.id === button.dataset.id);
    if (order) orderDetailsModal(order);
    return;
  }
  if (action === "refresh-shipment") {
    const order = orders.find((row) => row.id === button.dataset.id);
    if (!order) { toast("That order is no longer available."); return; }
    button.disabled = true;
    button.textContent = "Checking TrackCourier…";
    try {
      const result = await requestTrackCourierTracking(order.id);
      await refreshCloudCatalog();
      const refreshedOrder = orders.find((row) => row.id === order.id) || order;
      await orderDetailsModal(refreshedOrder);
      toast(result.hasScans ? "TrackCourier tracking refreshed." : result.message || "TrackCourier has no scans yet.");
    } catch (error) {
      console.error("Could not refresh TrackCourier tracking.", error);
      toast(error.message || "Could not refresh TrackCourier tracking.");
      button.disabled = false;
      button.textContent = "Refresh tracking from TrackCourier";
    }
    return;
  }
  if (action === "export-orders") {
    const currentAdminPage = currentPage.replace("Admin", "");
    downloadOrdersCSV(currentAdminPage === "Home" ? adminReportOrders : adminOrderRows());
    return;
  }
  if (action === "customer-detail") {
    const profile = customerProfiles.find((row) => row.id === button.dataset.id);
    if (profile) customerDetailsModal(profile);
    return;
  }
  if (action === "customer-status") {
    const status = button.dataset.status;
    const reason = status === "suspended" ? window.prompt("Reason for suspending this account:") : null;
    if (status === "suspended" && reason === null) return;
    const { error } = await supabaseClient.rpc("set_customer_account_status", {
      target_user_id: button.dataset.id,
      new_status: status,
      reason
    });
    if (error) { toast(error.message); return; }
    await refreshCloudCatalog();
    const profile = customerProfiles.find((row) => row.id === button.dataset.id);
    if (profile) customerDetailsModal(profile);
    toast(status === "suspended" ? "Customer account suspended and audited." : "Customer account reactivated and audited.");
    return;
  }
  if (action === "exit-admin") { adminMode = false; changePage("Home"); return; }
  if (action === "close") { closeModal(); return; }
  if (action === "cancel-upi-qr") { closeModal(); return; }
  if (action === "close-shop") { closeModal(); changePage("Shop"); return; }
  if (action === "checkout") {
    const restored = await restoreCustomerSession();
    if (restored === null) return;
    checkoutModal();
    return;
  }
  if (action === "add-checkout-address") { setCheckoutAddressMode(true); return; }
  if (action === "choose-saved-address") { setCheckoutAddressMode(false); return; }
  if (action === "available-coupons") { couponPickerModal(button.dataset.origin || "cart-modal"); return; }
  if (action === "apply-coupon") { await applyCouponCode(button.dataset.code, button.dataset.origin); return; }
  if (action === "remove-coupon") {
    appliedCoupon = "";
    if (currentPage === "Bag") render();
    else cartModal();
    toast("Coupon removed from your bag.");
    return;
  }
  if (action === "new-coupon") { couponAdminModal(); return; }
  if (action === "edit-coupon") {
    const coupon = coupons.find((item) => item.code === button.dataset.code);
    if (coupon) couponAdminModal(coupon);
    return;
  }
  if (action === "toggle-coupon") {
    if (!hasAdminAccess(user) || !supabaseClient) { toast("Administrator access is required to manage coupons."); return; }
    const { error } = await supabaseClient.from("coupons").update({ active: button.dataset.active === "true" }).eq("code", button.dataset.code);
    if (error) { toast(error.message); return; }
    await refreshCloudCatalog();
    toast(button.dataset.active === "true" ? "Coupon enabled." : "Coupon disabled.");
    return;
  }
  if (action === "delete-coupon") {
    if (!hasAdminAccess(user) || !supabaseClient) { toast("Administrator access is required to manage coupons."); return; }
    if (!window.confirm(`Delete coupon ${button.dataset.code}?`)) return;
    const { error } = await supabaseClient.from("coupons").delete().eq("code", button.dataset.code);
    if (error) { toast(error.message); return; }
    if (appliedCoupon === button.dataset.code) appliedCoupon = "";
    await refreshCloudCatalog();
    toast("Coupon deleted.");
    return;
  }
  if (action === "upi-qr") { await startRazorpayQrPayment(button); return; }
  if (action === "toggle-shop-filters") { shopFiltersOpen = !shopFiltersOpen; render(); return; }
  if (action === "clear-shop-filters") { shopCategory = "All"; shopBrand = "All"; shopSort = "featured"; render(); return; }
  if (action === "bag-quantity") {
    const line = cart.find((item) => item.id === button.dataset.id);
    if (!line) return;
    line.qty = Number(line.qty || 1) + Number(button.dataset.delta || 0);
    if (line.qty <= 0) cart = cart.filter((item) => item.id !== line.id);
    const couponCleared = clearIneligibleCoupon();
    persist(keys.cart, cart);
    render();
    if (couponCleared) toast("The coupon was removed because your bag no longer meets its minimum purchase.");
    return;
  }
  if (action === "remove-cart") {
    cart = cart.filter((line) => line.id !== button.dataset.id);
    const couponCleared = clearIneligibleCoupon();
    persist(keys.cart, cart);
    if (currentPage === "Bag") render(); else { cartModal(); render(); }
    if (couponCleared) toast("The coupon was removed because your bag no longer meets its minimum purchase.");
    return;
  }
  if (action === "customer-signout") {
    if (!supabaseClient || !window.SovaAuth) { toast("Could not sign out because authentication is unavailable."); return; }
    const { error } = await window.SovaAuth.signOut(supabaseClient);
    if (error) { toast(error.message || "Could not sign out."); return; }
    user = null; authSession = null; customerProfile = null; savedAddresses = []; orders = [];
    editingAddressId = ""; addressFormOpen = false;
    currentPage = "Home";
    render();
    toast("You have signed out.");
    return;
  }
  if (action === "profile-password-reset") { sendPasswordReset(user?.email); return; }
  if (action === "new-product") { productModal(null); return; }
  if (action === "new-promotion") { promotionModal(); return; }
  if (action === "new-carousel-slide") {
    openWideModal(`<div class="modal-top"><span class="eyebrow">HOMEPAGE STORY</span><button class="modal-x" data-action="close">×</button></div><h2>Add a carousel slide.</h2><form id="carousel-create-form"><label>Image URL<input type="url" name="image_url" placeholder="https://…"></label><label>Upload image<input type="file" name="imageFile" accept="image/jpeg,image/png,image/webp"></label><label>Image description<input name="alt_text" maxlength="240" required></label><label>Caption<input name="note" maxlength="120"></label><label>Display order<input type="number" name="sort_order" value="${managedCarouselSlides.length}" step="1" required></label><label class="carousel-active"><input type="checkbox" name="active" checked> Show on homepage</label><button class="button button-dark full-button">Add slide</button></form>`);
    return;
  }
  if (action === "delete-carousel-slide") {
    if (!hasAdminAccess(user) || !supabaseClient) { toast("Administrator sign-in is required to manage the homepage carousel."); return; }
    const { error } = await supabaseClient.from("home_carousel").delete().eq("id", button.dataset.id);
    if (error) { toast(error.message); return; }
    await refreshCloudCatalog();
    toast("Carousel slide removed.");
    return;
  }
  if (action === "edit-promotion") {
    const promotion = promotions.find((row) => row.id === button.dataset.id);
    if (promotion) promotionModal(promotion);
    return;
  }
  if (action === "toggle-promotion") {
    const { error } = await supabaseClient.from("promotions").update({ enabled: button.dataset.enabled === "true", updated_at: new Date().toISOString() }).eq("id", button.dataset.id);
    if (error) { toast(error.message); return; }
    await refreshCloudCatalog();
    return;
  }
  if (action === "remove-promotion") {
    if (!window.confirm("Remove this scheduled promotion?")) return;
    const { error } = await supabaseClient.from("promotions").delete().eq("id", button.dataset.id);
    if (error) { toast(error.message); return; }
    await refreshCloudCatalog();
    toast("Promotion removed.");
    return;
  }
  if (action === "edit-product") { productModal(products.find((p) => p.id === button.dataset.id)); return; }
  if (action === "remove-product") {
    if (supabaseClient) {
      const { error } = await supabaseClient.from("products").delete().eq("id", button.dataset.id);
      if (error) { toast(error.message); return; }
    }
    products = products.filter((p) => p.id !== button.dataset.id); persist(keys.products, products); render(); toast("Item removed from your collection."); return;
  }
  if (action === "remove-category") {
    const categoryName = button.dataset.category;
    if (supabaseClient) {
      const { error } = await supabaseClient.from("categories").delete().eq("name", categoryName);
      if (error) { toast(error.message); return; }
    }
    categories = categories.filter((c) => c !== categoryName); delete categoryImages[categoryName]; persist(keys.categories, categories); persist(keys.categoryImages, categoryImages); render(); return;
  }
  if (action === "new-review") { openModal(`<div class="modal-top"><span class="eyebrow">SHARE A LITTLE LOVE</span><button class="modal-x" data-action="close">×</button></div><h2>Add a customer review.</h2><form id="review-form"><label>Product<select name="productId" required>${products.map((p) => `<option value="${esc(p.id)}">${esc(p.title)}</option>`).join("")}</select></label><label>Customer name<input name="name" required></label><label>Rating<select name="rating"><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option></select></label><label>Review<textarea name="review" required></textarea></label><label>Customer photo URL<input type="url" name="photo"></label><button class="button button-dark full-button">Add review</button></form><small class="fine-print">Manually added admin review.</small>`); return; }
  if (action === "remove-review") {
    if (supabaseClient) {
      const { error } = await supabaseClient.from("reviews").delete().eq("id", button.dataset.id);
      if (error) { toast(error.message); return; }
      await refreshCloudCatalog();
      toast("Review removed.");
      return;
    }
    reviews = reviews.filter((r) => r.id !== button.dataset.id); persist(keys.reviews, reviews); render(); toast("Review removed from this preview."); return;
  }
  if (action === "approve-review") {
    const { error } = await supabaseClient.from("reviews").update({ approved: true }).eq("id", button.dataset.id);
    if (error) { toast(error.message); return; }
    await refreshCloudCatalog();
    toast("Review approved and published.");
    return;
  }
  if (action === "search") { changePage("Shop"); setTimeout(() => document.getElementById("shop-search")?.focus(), 0); return; }
  if (action === "google") {
    if (!supabaseClient) { toast("Configure Supabase and enable Google in Authentication → Providers first."); return; }
    if (authProviderStatus.google !== true) { toast("Google sign-in is not ready. Enable it in Supabase Authentication → Providers and verify the Google callback URL."); return; }
    if (!window.SovaAuth) { toast("The Sova authentication module did not load. Refresh and try again."); return; }
    const redirectTo = getAuthRedirectUrl();
    if (!redirectTo) return;
    try {
      const { error } = await window.SovaAuth.signInWithGoogle(supabaseClient, redirectTo);
      if (error) toast(error.message);
    } catch (error) {
      console.error("Could not start Google sign-in.", error);
      toast("Google sign-in could not start. Check the Supabase Google provider setup.");
    }
    return;
  }
});
document.addEventListener("input", (event) => {
  if (["shop-search", "admin-order-search", "admin-order-from", "admin-order-to", "admin-customer-search", "admin-item-search"].includes(event.target.id)) {
    const id = event.target.id, value = event.target.value, position = event.target.selectionStart;
    if (id === "shop-search") shopQuery = value;
    if (id === "admin-order-search") adminOrderQuery = value;
    if (id === "admin-order-from") adminOrderFrom = value;
    if (id === "admin-order-to") adminOrderTo = value;
    if (id === "admin-customer-search") adminCustomerSearch = value;
    if (id === "admin-item-search") adminItemSearch = value;
    render();
    const refreshed = document.getElementById(id);
    if (refreshed) { refreshed.value = value; refreshed.focus(); if (id === "shop-search" || id === "admin-order-search" || id === "admin-customer-search" || id === "admin-item-search") refreshed.setSelectionRange(position, position); }
  }
});
document.addEventListener("change", async (event) => {
  if (event.target.id === "category-filter") {
    shopCategory = event.target.value;
    shopBrand = "All";
    render();
    return;
  }
  if (event.target.id === "brand-filter") { shopBrand = event.target.value; render(); return; }
  if (event.target.id === "sort-products") { shopSort = event.target.value; render(); return; }
  if (event.target.id === "admin-range") {
    adminRange = event.target.value;
    render();
    return;
  }
  if (event.target.id === "admin-from-date") { adminFromDate = event.target.value; render(); return; }
  if (event.target.id === "admin-to-date") { adminToDate = event.target.value; render(); return; }
  if (event.target.id === "admin-order-status") { adminOrderStatus = event.target.value; render(); return; }
  if (event.target.id === "admin-payment-status") { adminPaymentStatus = event.target.value; render(); return; }
  if (event.target.matches(".admin-item-category")) {
    const product = products.find((row) => row.id === event.target.dataset.id);
    if (!product || !categories.includes(event.target.value)) return;
    if (supabaseClient) {
      const { error } = await supabaseClient.from("products").update({ category: event.target.value }).eq("id", product.id);
      if (error) { toast(error.message); render(); return; }
    }
    product.category = event.target.value;
    persist(keys.products, products);
    render();
    toast(`Moved to ${event.target.value}.`);
    return;
  }
  if (event.target.matches(".status-select")) {
    const order = orders.find((o) => o.id === event.target.dataset.order);
    if (order) {
      const nextStatus = event.target.value;
      const changedAt = new Date().toISOString();
      const statusUpdate = { status: nextStatus, updated_at: changedAt };
      if (["Dispatched", "Shipped", "In transit"].includes(nextStatus)) statusUpdate.dispatched_at = order.dispatched_at || changedAt;
      if (nextStatus === "Delivered") statusUpdate.delivered_at = order.delivered_at || changedAt;
      if (nextStatus === "Cancelled") statusUpdate.cancelled_at = order.cancelled_at || changedAt;
      if (nextStatus === "Returned") statusUpdate.returned_at = order.returned_at || changedAt;
      if (supabaseClient) {
        const { error } = await supabaseClient.from("orders").update(statusUpdate).eq("id", order.id);
        if (error) { toast(error.message); return; }
      }
      Object.assign(order, statusUpdate); persist(keys.orders, orders); toast(supabaseClient ? "Order status updated and recorded." : "Order status updated in this browser.");
    }
  }
});
document.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === "header-search") {
    const query = String(new FormData(form).get("q") || "").trim();
    shopQuery = query;
    shopCategory = "All";
    shopBrand = "All";
    shopSort = "featured";
    shopFiltersOpen = false;
    currentPage = "Shop";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (form.id === "track-form") {
    const formData = new FormData(form);
    const reference = String(formData.get("tracking") || "").trim();
    const courier = String(formData.get("courier") || "").trim();
    const resultElement = document.getElementById("tracking-result");
    const button = form.querySelector("button[type='submit'], button");
    if (!reference || !resultElement) return;
    if (!supabaseClient) {
      resultElement.innerHTML = trackResult(reference);
      return;
    }
    const originalText = button?.textContent || "Find my order";
    if (button) { button.disabled = true; button.textContent = "Checking TrackCourier…"; }
    resultElement.textContent = "Checking the latest courier tracking…";
    try {
      const tracking = await requestTrackCourierTracking(reference, courier);
      resultElement.innerHTML = trackCourierTrackingResult(tracking);
    } catch (error) {
      console.error("Could not retrieve TrackCourier tracking.", error);
      resultElement.innerHTML = `<div class="notice" role="alert">${esc(error.message || "Could not retrieve TrackCourier tracking.")}</div>`;
    } finally {
      if (button) { button.disabled = false; button.textContent = originalText; }
    }
    return;
  }
  if (form.id === "carousel-create-form" || form.classList.contains("carousel-edit-form")) {
    if (!hasAdminAccess(user) || !supabaseClient) { toast("Administrator sign-in is required to manage the homepage carousel."); return; }
    const data = new FormData(form);
    const sortOrder = Number(data.get("sort_order"));
    if (!Number.isInteger(sortOrder)) { toast("Display order must be a whole number."); return; }
    const slideId = form.dataset.slideId || crypto.randomUUID();
    const imageFile = form.querySelector('input[name="imageFile"]')?.files[0];
    let imageUrl = String(data.get("image_url") || "").trim();
    if (imageFile && (!["image/jpeg", "image/png", "image/webp"].includes(imageFile.type) || imageFile.size > 8 * 1024 * 1024)) {
      toast("Use a JPG, PNG, or WebP carousel image up to 8 MB.");
      return;
    }
    try {
      if (imageFile) {
        const extension = imageFile.type === "image/jpeg" ? "jpg" : imageFile.type.split("/")[1];
        const path = `${slideId}/${crypto.randomUUID()}.${extension}`;
        const { error: uploadError } = await supabaseClient.storage.from("home-carousel-images")
          .upload(path, imageFile, { contentType: imageFile.type, upsert: false });
        if (uploadError) { toast(`Image upload failed: ${uploadError.message}`); return; }
        imageUrl = supabaseClient.storage.from("home-carousel-images").getPublicUrl(path).data.publicUrl;
      }
      if (!/^https?:\/\//i.test(imageUrl)) { toast("Add an HTTPS image URL or upload an image file."); return; }
      const payload = {
        image_url: imageUrl,
        alt_text: String(data.get("alt_text") || "").trim(),
        note: String(data.get("note") || "").trim(),
        sort_order: sortOrder,
        active: data.has("active"),
        updated_at: new Date().toISOString()
      };
      if (!form.dataset.slideId) payload.id = slideId;
      const result = form.dataset.slideId
        ? await supabaseClient.from("home_carousel").update(payload).eq("id", form.dataset.slideId).select("id").single()
        : await supabaseClient.from("home_carousel").insert(payload).select("id").single();
      if (result.error) { toast(result.error.message); return; }
      if (form.id === "carousel-create-form") closeModal();
      await refreshCloudCatalog();
      toast(form.dataset.slideId ? "Carousel slide updated." : "Carousel slide added.");
    } catch (error) {
      console.error("Could not save the home carousel slide.", error);
      toast(error.message || "Could not save the carousel slide.");
    }
    return;
  }
  if (form.id === "profile-form") {
    if (!user || !supabaseClient) { toast("Sign in to update your profile."); return; }
    const data = new FormData(form);
    const fullName = String(data.get("full_name") || "").trim();
    if (!fullName) { toast("Enter your name to save your profile."); return; }
    try {
      const { data: updatedProfile, error } = await supabaseClient.from("user_profiles").update({
        full_name: fullName,
        phone: String(data.get("phone") || "").trim(),
        alternate_phone: String(data.get("alternate_phone") || "").trim() || null,
        updated_at: new Date().toISOString()
      }).eq("id", user.id).select("*").single();
      if (error) { toast(error.message); return; }
      customerProfile = updatedProfile;
      user.name = updatedProfile.full_name;
      render();
      toast("Profile details saved.");
    } catch (error) {
      console.error("Could not save the customer profile.", error);
      toast(error.message || "Could not save your profile.");
    }
    return;
  }
  if (form.getAttribute("id") === "profile-address-form") {
    if (!user || !supabaseClient) { toast("Sign in to manage delivery addresses."); return; }
    const data = new FormData(form);
    const addressId = String(data.get("id") || "");
    const makeDefault = data.has("is_default");
    const addressData = {
      receiver_name: String(data.get("receiver_name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      alternate_phone: String(data.get("alternate_phone") || "").trim() || null,
      house_street: String(data.get("house_street") || "").trim(),
      landmark: String(data.get("landmark") || "").trim() || null,
      city: String(data.get("city") || "").trim(),
      district: String(data.get("district") || "").trim(),
      state: String(data.get("state") || "").trim(),
      pin_code: String(data.get("pin_code") || "").trim(),
      address_type: String(data.get("address_type") || "Home"),
      delivery_instructions: String(data.get("delivery_instructions") || "").trim() || null,
      is_default: false
    };
    try {
      const result = addressId
        ? await supabaseClient.from("addresses").update(addressData).eq("id", addressId).eq("user_id", user.id).select("*").single()
        : await supabaseClient.from("addresses").insert({ ...addressData, user_id: user.id }).select("*").single();
      if (result.error) { toast(result.error.message); return; }
      const savedAddress = result.data;
      if (makeDefault) {
        const { error: defaultError } = await supabaseClient.rpc("set_default_address", { target_address_id: savedAddress.id });
        if (defaultError) {
          toast(`Address saved, but its default setting could not be changed: ${defaultError.message}`);
          await refreshCloudCatalog();
          return;
        }
        savedAddress.is_default = true;
      }
      savedAddresses = [
        savedAddress,
        ...savedAddresses.filter((address) => address.id !== savedAddress.id)
      ].map((address) => ({ ...address, is_default: makeDefault ? address.id === savedAddress.id : address.is_default }));
      savedAddresses.sort((a, b) => Number(b.is_default) - Number(a.is_default) || new Date(b.created_at) - new Date(a.created_at));
      editingAddressId = "";
      addressFormOpen = false;
      render();
      toast(addressId ? "Address updated." : "Address added.");
    } catch (error) {
      console.error("Could not save a customer delivery address.", error);
      toast(error.message || "Could not save this address.");
    }
    return;
  }
  if (form.id === "auth-signin") { authAction("signin", form); return; }
  if (form.id === "auth-signup") { authAction("signup", form); return; }
  if (form.id === "admin-login-form") {
    if (!supabaseClient) { toast("Configure Supabase before enabling admin sign-in."); return; }
    await authAction("signin", form);
    return;
  }
  if (form.id === "team-reward-form") {
    if (!hasAdminAccess(user) || !supabaseClient) { toast("Administrator access is required to create team rewards."); return; }
    const data = new FormData(form);
    const salesCount = Number(data.get("sales_count"));
    const salesTarget = Number(data.get("sales_target"));
    const department = String(data.get("department") || "");
    if (!["technical", "finance", "management", "outreach"].includes(department)
      || !Number.isInteger(salesCount) || salesCount < 0
      || !Number.isInteger(salesTarget) || salesTarget < 1) {
      toast("Choose a team and enter a valid sales count and target.");
      return;
    }
    const { error } = await supabaseClient.rpc("create_team_reward", {
      p_department: department,
      p_sales_count: salesCount,
      p_sales_target: salesTarget
    });
    if (error) { toast(`Could not create the team reward: ${error.message}`); return; }
    form.reset();
    teamAdminData.loaded = false;
    await loadTeamAdminData();
    toast(salesCount >= salesTarget ? "Target met — the email-restricted 50% coupon was issued." : "Reward cycle created. The coupon remains locked until the target is met.");
    return;
  }
  if (form.matches(".team-sales-form")) {
    if (!hasAdminAccess(user) || !supabaseClient) { toast("Administrator access is required to update sales rewards."); return; }
    const salesCount = Number(new FormData(form).get("sales_count"));
    if (!Number.isInteger(salesCount) || salesCount < 0) { toast("Enter a valid non-negative sales count."); return; }
    const { error } = await supabaseClient.rpc("record_team_reward_sales", {
      p_reward_id: form.dataset.id,
      p_sales_count: salesCount
    });
    if (error) { toast(`Could not update the reward: ${error.message}`); return; }
    teamAdminData.loaded = false;
    await loadTeamAdminData();
    toast("Sales updated. The coupon is issued automatically when the target is reached.");
    return;
  }
  if (form.id === "coupon-form") {
    const code = String(new FormData(form).get("code") || "").trim().toUpperCase();
    await applyCouponCode(code, form.closest(".modal-card") ? "cart-modal" : "bag-page");
    return;
  }
  if (form.id === "admin-coupon-form") {
    if (!hasAdminAccess(user) || !supabaseClient) { toast("Administrator access is required to manage coupons."); return; }
    const data = new FormData(form);
    const code = String(data.get("code") || "").trim().toUpperCase();
    const name = String(data.get("name") || "").trim();
    const discountPercent = Number(data.get("discount_percent"));
    const minimumPurchase = Number(data.get("minimum_purchase"));
    const description = String(data.get("description") || "").trim();
    if (!/^[A-Z0-9_-]{2,32}$/.test(code)) { toast("Coupon code must be 2–32 letters, numbers, dashes or underscores."); return; }
    if (!name || !description || !Number.isInteger(discountPercent) || discountPercent < 1 || discountPercent > 100
      || !Number.isFinite(minimumPurchase) || minimumPurchase < 0) {
      toast("Enter a coupon name, reason, 1–100% discount, and a minimum purchase of zero or more.");
      return;
    }
    const payload = {
      code,
      name,
      description,
      discount_percent: discountPercent,
      minimum_purchase: Math.round(minimumPurchase * 100) / 100,
      active: data.has("active")
    };
    const originalCode = form.dataset.originalCode;
    const result = originalCode
      ? await supabaseClient.from("coupons").update(payload).eq("code", originalCode)
      : await supabaseClient.from("coupons").insert(payload);
    if (result.error) { toast(`Could not save coupon: ${result.error.message}`); return; }
    closeModal();
    await refreshCloudCatalog();
    toast(originalCode ? "Coupon updated." : "Coupon created and available in the bag.");
    return;
  }
  if (form.id === "address-form") {
    const data = new FormData(form);
    const selectedId = String(data.get("savedAddress") || "");
    let address;
    if (selectedId) {
      const saved = savedAddresses.find((item) => String(item.id) === selectedId);
      if (!saved) { toast("Choose a saved address from your account or enter a new one."); return; }
      address = {
        id: saved.id,
        receiver: saved.receiver_name, phone: saved.phone, alternate: saved.alternate_phone || "",
        street: saved.house_street, landmark: saved.landmark || "", city: saved.city,
        district: saved.district, state: saved.state, pin: saved.pin_code,
        addressType: saved.address_type || "Home", instructions: saved.delivery_instructions || ""
      };
    } else {
      address = Object.fromEntries(data);
      if (supabaseClient) {
        const isDefault = data.get("isDefault") !== null;
        const { data: savedAddress, error } = await supabaseClient.from("addresses").insert({
          user_id: user.id, receiver_name: address.receiver, phone: address.phone,
          alternate_phone: address.alternate || null, house_street: address.street,
          landmark: address.landmark || null, city: address.city, district: address.district,
          state: address.state, pin_code: address.pin, address_type: address.addressType || "Home",
          delivery_instructions: address.instructions || null, is_default: false
        }).select("*").single();
        if (error) { toast(error.message); return; }
        if (isDefault) {
          const { error: defaultError } = await supabaseClient.rpc("set_default_address", { target_address_id: savedAddress.id });
          if (defaultError) { toast(`Address saved but default selection was not updated: ${defaultError.message}`); savedAddresses.unshift(savedAddress); return; }
          savedAddress.is_default = true;
          savedAddresses.forEach((item) => { item.is_default = item.id === savedAddress.id; });
        }
        savedAddresses.unshift(savedAddress);
        address.id = savedAddress.id;
      }
    }
    paymentModal(address);
    return;
  }
  if (form.id === "payment-form") {
    if (supabaseClient) {
      const button = form.querySelector("button[type='submit']");
      if (button) await startRazorpayCheckout(button);
      return;
    }
    const data = new FormData(form);
    const id = `SOVA${1043 + orders.length}`;
    orders.unshift({ id, name: user.name, item: cart.map((line) => products.find((p) => p.id === line.id)?.title).filter(Boolean).join(", "), amount: cartTotal(), status: "Processing", city: "Your address", date: new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()), payment: data.get("method") });
    persist(keys.orders, orders); cart = []; appliedCoupon = ""; persist(keys.cart, cart); closeModal(); render(); toast(`Demo order ${id} placed — no payment was collected.`); return;
  }
  if (form.id === "refund-form") {
    const config = window.SOVA_SUPABASE_CONFIG;
    const { data: sessionResult, error: sessionError } = await supabaseClient.auth.getSession();
    if (sessionError || !sessionResult.session?.access_token) { toast(sessionError?.message || "Sign in again to process a refund."); return; }
    const data = new FormData(form);
    try {
      const response = await fetch(`${config.url}/functions/v1/razorpay-checkout`, {
        method: "POST",
        headers: {
          apikey: config.anonKey,
          Authorization: `Bearer ${sessionResult.session.access_token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          action: "create-refund",
          orderId: form.dataset.id,
          amount: Number(data.get("amount")),
          reason: String(data.get("reason") || "").trim()
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Refund request failed.");
      await refreshCloudCatalog();
      const updatedOrder = orders.find((order) => order.id === form.dataset.id);
      if (updatedOrder) await orderDetailsModal(updatedOrder);
      toast(`Razorpay refund ${result.status}.`);
    } catch (error) {
      console.error("Could not process Razorpay refund.", error);
      toast(error.message || "Could not process refund.");
    }
    return;
  }
  if (form.id === "shipment-form") {
    const data = Object.fromEntries(new FormData(form));
    const toTimestamp = (value) => value ? new Date(value).toISOString() : null;
    const shipment = {
      carrier: String(data.carrier || "").trim() || null,
      tracking_number: String(data.tracking || "").trim() || null,
      tracking_url: String(data.trackingUrl || "").trim() || null,
      dispatched_at: toTimestamp(data.dispatchedAt),
      estimated_delivery: String(data.estimatedDelivery || "") || null,
      delivered_at: toTimestamp(data.deliveredAt),
      shipping_cost: data.shippingCost === "" ? null : Number(data.shippingCost),
      updated_at: new Date().toISOString()
    };
    const order = orders.find((row) => row.id === form.dataset.id);
    if (!order) { toast("That order is no longer available."); return; }
    if (shipment.shipping_cost !== null && (!Number.isFinite(shipment.shipping_cost) || shipment.shipping_cost < 0)) { toast("Actual courier shipping cost must be zero or a positive amount."); return; }
    const { error } = await supabaseClient.from("orders").update(shipment).eq("id", order.id);
    if (error) { toast(error.message); return; }
    const { error: shipmentError } = await supabaseClient.from("shipments").upsert({
      order_id: order.id,
      courier: shipment.carrier,
      awb_number: shipment.tracking_number,
      tracking_url: shipment.tracking_url,
      dispatched_at: shipment.dispatched_at,
      estimated_delivery: shipment.estimated_delivery,
      delivered_at: shipment.delivered_at,
      status: shipment.delivered_at ? "delivered" : shipment.dispatched_at ? "dispatched" : "pending",
      updated_at: shipment.updated_at
    }, { onConflict: "order_id" });
    if (shipmentError) { toast(`Order details saved, but shipment record was not saved: ${shipmentError.message}`); return; }
    Object.assign(order, shipment);
    orderDetailsModal(order);
    toast("Shipment details saved.");
    return;
  }
  if (form.id === "promotion-form") {
    const data = new FormData(form);
    const id = form.dataset.id || crypto.randomUUID();
    let imageUrl = String(data.get("imageUrl") || "").trim();
    let stickerUrl = String(data.get("stickerUrl") || "").trim();
    const imageFile = form.querySelector('input[name="imageFile"]').files[0];
    const stickerFile = form.querySelector('input[name="stickerFile"]').files[0];
    const uploads = [imageFile, stickerFile].filter(Boolean);
    if (uploads.some((file) => !["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024)) {
      toast("Use JPG, PNG, or WebP promotion images up to 8 MB each.");
      return;
    }
    for (const [file, kind] of [[imageFile, "banner"], [stickerFile, "sticker"]]) {
      if (!file) continue;
      const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
      const path = `${id}/${kind}-${crypto.randomUUID()}.${ext}`;
      const { error } = await supabaseClient.storage.from("promotion-images").upload(path, file, { contentType: file.type, upsert: false });
      if (error) { toast(error.message); return; }
      const { data: publicFile } = supabaseClient.storage.from("promotion-images").getPublicUrl(path);
      if (kind === "banner") imageUrl = publicFile.publicUrl;
      else stickerUrl = publicFile.publicUrl;
    }
    const startsAt = new Date(String(data.get("starts"))).toISOString();
    const endsAt = new Date(String(data.get("ends"))).toISOString();
    if (new Date(endsAt) <= new Date(startsAt)) { toast("The promotion end must be after its start."); return; }
    const { error } = await supabaseClient.from("promotions").upsert({
      id,
      festival_name: String(data.get("festival")).trim(),
      image_url: imageUrl || null,
      sticker_url: stickerUrl || null,
      offer_text: String(data.get("offer")).trim(),
      discount_code: String(data.get("coupon") || "") || null,
      starts_at: startsAt,
      ends_at: endsAt,
      enabled: data.get("enabled") !== null,
      marquee_text: String(data.get("marquee") || "").trim() || null,
      updated_at: new Date().toISOString()
    });
    if (error) { toast(error.message); return; }
    closeModal();
    await refreshCloudCatalog();
    toast("Promotion saved.");
    return;
  }
  if (form.id === "product-form") {
    const data = Object.fromEntries(new FormData(form));
    const id = form.dataset.id || `sv-${Date.now()}`;
    const existingProduct = products.find((product) => product.id === id);
    const originalImages = existingProduct?.images?.length
      ? existingProduct.images
      : existingProduct?.image ? [existingProduct.image] : [];
    const originalImage = existingProduct?.image || originalImages[0] || "";
    let image = String(data.image || "").trim();
    let extraImages = String(data.images || "").split(",").map((url) => url.trim()).filter(Boolean);
    const uploads = [...form.querySelector('input[name="photos"]').files].filter((file) => file.size > 0);
    const imageUrlChanged = Boolean(existingProduct) && image !== originalImage;
    const extraImagesChanged = Boolean(existingProduct)
      && JSON.stringify(extraImages) !== JSON.stringify(originalImages.slice(1));
    if (existingProduct && (uploads.length || imageUrlChanged || extraImagesChanged)) {
      if (uploads.length && !imageUrlChanged) image = "";
      if (!extraImagesChanged) extraImages = [];
    }
    const videoUrls = String(data.videoUrls || "").split(/[\n,]/).map((url) => url.trim()).filter(Boolean);
    const videoUploads = [...form.querySelector('input[name="videos"]').files].filter((file) => file.size > 0);
    if (uploads.length && !supabaseClient) { toast("Connect Supabase before uploading product photos; use image URLs in preview mode."); return; }
    if (uploads.some((file) => !["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024)) { toast("Use JPG, PNG, or WebP images up to 8 MB each."); return; }
    if (videoUploads.length && !supabaseClient) { toast("Connect Supabase before uploading product videos; use video URLs in preview mode."); return; }
    if (videoUploads.some((file) => !["video/mp4", "video/webm", "video/quicktime"].includes(file.type) || file.size > 50 * 1024 * 1024)) { toast("Use MP4, WebM, or MOV videos up to 50 MB each."); return; }
    const invalidVideoUrl = videoUrls.some((url) => {
      try { return !["http:", "https:"].includes(new URL(url).protocol); }
      catch { return true; }
    });
    if (invalidVideoUrl) { toast("Enter valid HTTP or HTTPS video URLs."); return; }
    if (uploads.length) {
      const uploadedImageUrls = [];
      for (const file of uploads) {
        const ext = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
        const path = `${id}/${crypto.randomUUID()}.${ext}`;
        const { error } = await supabaseClient.storage.from("product-images").upload(path, file, { contentType: file.type, upsert: false });
        if (error) { toast(error.message); return; }
        const { data: publicFile } = supabaseClient.storage.from("product-images").getPublicUrl(path);
        uploadedImageUrls.push(publicFile.publicUrl);
      }
      extraImages = [...uploadedImageUrls, ...extraImages];
      if (!image) image = extraImages.shift();
    }
    if (videoUploads.length) {
      for (const file of videoUploads) {
        const ext = file.type === "video/quicktime" ? "mov" : file.type.split("/")[1];
        const path = `${id}/${crypto.randomUUID()}.${ext}`;
        const { error } = await supabaseClient.storage.from("product-videos").upload(path, file, { contentType: file.type, upsert: false });
        if (error) { toast(error.message); return; }
        const { data: publicFile } = supabaseClient.storage.from("product-videos").getPublicUrl(path);
        videoUrls.push(publicFile.publicUrl);
      }
    }
    if (!image) { toast("Add a product image URL or upload at least one product photo."); return; }
    const specs = Object.fromEntries(data.specs.split("\n").map((line) => line.split(/:(.*)/s).map((part) => part.trim())).filter(([key, value]) => key && value));
    const product = { id, title: data.title.trim(), brand: String(data.brand || "").trim(), category: data.category, price: Number(data.price), original: Number(data.original), cost_price: data.costPrice === "" ? null : Number(data.costPrice), tax_rate: Number(data.taxRate), admin_rating: data.adminRating === "" ? null : Number(data.adminRating), stock_quantity: Number(data.stock), sku: String(data.sku || "").trim(), status: String(data.status), tag: data.tag.trim() || "A Sova find", image, images: [image, ...new Set(extraImages.filter((url) => url !== image))], video_urls: [...new Set(videoUrls)], description: data.description.trim(), features: data.features.split("\n").map((item) => item.trim()).filter(Boolean), specs };
    if (product.price >= product.original) { toast("Original price should be higher than the sale price."); return; }
    if (product.cost_price !== null && (!Number.isFinite(product.cost_price) || product.cost_price < 0)) { toast("Unit cost must be zero or a positive amount."); return; }
    if (product.admin_rating !== null && (!Number.isFinite(product.admin_rating) || product.admin_rating < 4.5 || product.admin_rating > 5 || Math.round(product.admin_rating * 10) !== product.admin_rating * 10)) { toast("Admin rating must be between 4.5 and 5, to one decimal place."); return; }
    if (!Number.isInteger(product.stock_quantity) || product.stock_quantity < 0) { toast("Stock quantity must be a whole number of zero or more."); return; }
    if (!Number.isFinite(product.tax_rate) || product.tax_rate < 0 || product.tax_rate > 100) { toast("Tax rate must be between 0 and 100 percent."); return; }
    if (supabaseClient) {
      const { error } = await supabaseClient.from("products").upsert({
        id: product.id, title: product.title, brand: product.brand, category: product.category, price: product.price,
        original: product.original, tax_rate: product.tax_rate, admin_rating: product.admin_rating, sku: product.sku || null, status: product.status, image: product.image,
        images: product.images, video_urls: product.video_urls, tag: product.tag, active: product.status === "published",
        description: data.description || "", features: data.features ? data.features.split("\n").map((item) => item.trim()).filter(Boolean) : [], specs
      });
      if (error) { toast(error.message); return; }
      const costResult = product.cost_price === null
        ? await supabaseClient.from("product_costs").delete().eq("product_id", id)
        : await supabaseClient.from("product_costs").upsert({ product_id: id, unit_cost: product.cost_price }, { onConflict: "product_id" });
      if (costResult.error) { toast(`Product saved, but its private cost was not saved: ${costResult.error.message}`); return; }
      const { error: inventoryError } = await supabaseClient.from("inventory").upsert({ product_id: id, quantity: product.stock_quantity, updated_at: new Date().toISOString() }, { onConflict: "product_id" });
      if (inventoryError) { toast(`Product saved, but stock was not saved: ${inventoryError.message}`); return; }
    }
    let imageCleanupWarning = "";
    if (supabaseClient && existingProduct) {
      const oldImageUrls = originalImages.filter((url) => !product.images.includes(url));
      const storagePaths = [...new Set(oldImageUrls.map((url) => productImageStoragePath(url, id)).filter(Boolean))];
      if (storagePaths.length) {
        try {
          const { error } = await supabaseClient.storage.from("product-images").remove(storagePaths);
          if (error) {
            console.error("Product was updated, but old image files could not be removed.", error);
            imageCleanupWarning = error.message;
          }
        } catch (error) {
          console.error("Product was updated, but old image files could not be removed.", error);
          imageCleanupWarning = error instanceof Error ? error.message : "Storage cleanup failed.";
        }
      }
    }
    products = form.dataset.id ? products.map((p) => p.id === id ? product : p) : [product, ...products];
    persist(keys.products, products); closeModal(); render();
    toast(imageCleanupWarning
      ? `Product updated, but old uploaded files could not be deleted from storage: ${imageCleanupWarning}`
      : form.dataset.id ? "Your item has been updated." : "Your new find is in the collection.");
    return;
  }
  if (form.id === "category-form") {
    const data = new FormData(form);
    const name = String(data.get("category")).trim();
    if (!categories.some((c) => c.toLowerCase() === name.toLowerCase())) categories.push(name);
    const image = String(data.get("image")).trim();
    if (image) categoryImages[name] = image;
    if (supabaseClient) {
      const { error } = await supabaseClient.from("categories").upsert({ name, image_url: image || null });
      if (error) { toast(error.message); return; }
    }
    persist(keys.categories, categories); persist(keys.categoryImages, categoryImages); render(); toast(`${name} added to categories.`); return;
  }
  if (form.id === "newsletter-form") { toast("You’re on the list — look out for a little note from us."); form.reset(); return; }
  if (form.id === "contact-form") {
    const data = new FormData(form);
    if (supabaseClient) {
      const { error } = await supabaseClient.from("support_inbox").insert({
        customer_name: String(data.get("name") || "").trim(),
        customer_email: String(data.get("email") || "").trim().toLowerCase(),
        subject: String(data.get("subject") || "Website support request").trim(),
        message: String(data.get("message") || "").trim()
      });
      if (error) { toast(`Your request could not be sent: ${error.message}`); return; }
      form.reset();
      toast("Your message has been saved to the customer-care inbox.");
      return;
    }
    const subject = encodeURIComponent(`Sova support request from ${String(data.get("name")).trim()}`);
    const body = encodeURIComponent(`Name: ${String(data.get("name")).trim()}\nEmail: ${String(data.get("email")).trim()}\n\n${String(data.get("message")).trim()}`);
    window.location.href = `mailto:sovaluxury@theredgmail.com?subject=${subject}&body=${body}`;
    toast("Your email app should open with your message ready to send.");
    return;
  }
  if (form.id === "review-form") {
    const data = new FormData(form);
    const productId = form.dataset.product;
    if (!productId) {
      if (supabaseClient) {
        const { error } = await supabaseClient.from("reviews").insert({
          product_id: data.get("productId"), user_id: user.id, reviewer_name: String(data.get("name")).trim(),
          rating: Number(data.get("rating")), body: String(data.get("review")).trim(),
          photo_url: String(data.get("photo") || "").trim() || null, approved: true
        });
        if (error) { toast(error.message); return; }
        await refreshCloudCatalog(); closeModal(); toast("Review published.");
        return;
      }
      reviews.push({ id: `rv-${Date.now()}`, name: String(data.get("name")).trim(), text: String(data.get("review")).trim(), rating: Number(data.get("rating")), productId: String(data.get("productId")), photo: String(data.get("photo") || "").trim(), approved: true });
      persist(keys.reviews, reviews); closeModal(); render(); toast("Review added to the storefront preview."); return;
    }
    if (!user) { toast("Sign in is required to submit a customer review."); return; }
    if (supabaseClient) {
      const { error } = await supabaseClient.from("reviews").insert({
        product_id: productId,
        user_id: user.id,
        reviewer_name: user.name,
        rating: Number(data.get("rating")),
        body: String(data.get("review")).trim(),
        photo_url: String(data.get("photo") || "").trim() || null
      });
      if (error) { toast(error.message); return; }
      form.reset();
      toast("Thanks! Your review is awaiting verification.");
      return;
    }
    reviews.push({ id: `rv-${Date.now()}`, productId, name: user.name, text: String(data.get("review")).trim(), rating: Number(data.get("rating")), photo: String(data.get("photo") || "").trim() });
    persist(keys.reviews, reviews); render(); toast("Review added to this browser preview.");
  }
});
document.getElementById("modal").addEventListener("click", (event) => { if (event.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
window.addEventListener("pagehide", () => {
  const qrPayment = activeQrPayment;
  if (!qrPayment) return;
  activeQrPayment = null;
  qrPayment.invoke({ action: "cancel-upi-qr", orderId: qrPayment.orderId }, true).catch((error) => {
    console.error("Could not cancel the UPI QR payment while leaving checkout.", error);
  });
});
async function initializeSupabase() {
  const config = window.SOVA_SUPABASE_CONFIG;
  if (!config?.url || !config?.anonKey || !window.supabase?.createClient) return;
  if (!window.SovaAuth) {
    backendError = "The Sova authentication module did not load.";
    render();
    return;
  }
  supabaseClient = window.supabase.createClient(config.url, config.anonKey);
  loadAuthProviderStatus();
  orders = [];
  customerProfiles = [];
  customerAddresses = [];
  savedAddresses = [];
  if (isAdminRoute) {
    products = [];
    categories = [];
    categoryImages = {};
    reviews = [];
  }
  window.SovaAuth.onAuthStateChange(supabaseClient, (event, session) => {
    const previousUserId = user?.id;
    authSession = session;
    user = userFromAuthUser(session?.user);
    if (previousUserId !== user?.id) {
      customerProfile = null;
      savedAddresses = [];
      orders = [];
      wishlistId = null;
      if (previousUserId) {
        likes = [];
        likesOwnerId = "guest";
        persist(keys.likes, likes);
        persist(keys.likesOwner, likesOwnerId);
      }
    }
    if (event === "SIGNED_IN") window.SOVA_LOG_ANALYTICS?.("login", { method: session?.user?.app_metadata?.provider || "unknown" });
    if (event === "PASSWORD_RECOVERY") {
      openModal(`<div class="modal-top"><span class="eyebrow">SECURE ACCOUNT</span></div><h2>Choose a new password.</h2><form id="update-password-form"><label>New password<input type="password" name="password" minlength="8" autocomplete="new-password" required></label><button class="button button-dark full-button">Update password</button></form>`);
    }
    render();
    if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") setTimeout(() => refreshCloudCatalog(), 0);
  });
  supabaseClient.channel("sova-live-storefront")
    .on("postgres_changes", { event: "*", schema: "public", table: "products" }, () => refreshCloudCatalog())
    .on("postgres_changes", { event: "*", schema: "public", table: "categories" }, () => refreshCloudCatalog())
    .on("postgres_changes", { event: "*", schema: "public", table: "home_carousel" }, () => refreshCloudCatalog())
    .on("postgres_changes", { event: "*", schema: "public", table: "reviews" }, () => refreshCloudCatalog())
    .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, () => refreshCloudCatalog())
    .subscribe();
  const { data, error } = await window.SovaAuth.getSession(supabaseClient);
  if (error) { backendError = error.message; }
  authSession = data?.session || authSession || null;
  user = userFromAuthUser(authSession?.user);
  render();
  await refreshCloudCatalog();
}
document.addEventListener("submit", async (event) => {
  const form = event.target;
  if (form.id !== "update-password-form") return;
  event.preventDefault();
  const password = new FormData(form).get("password");
  const { error } = await window.SovaAuth.updatePassword(supabaseClient, password);
  if (error) { toast(error.message); return; }
  closeModal(); toast("Your password has been updated.");
});
function showAuthCallbackError() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const error = params.get("error");
  if (!error) return;
  const code = params.get("error_code");
  const description = params.get("error_description");
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  toast(code === "otp_expired"
    ? "That verification link has expired or was already used. Request a fresh email link."
    : description || "The authentication link could not be verified. Request a fresh link and try again.");
}
render();
showAuthCallbackError();
initializeSupabase();
setInterval(() => {
  if (!isAdminRoute && currentPage === "Home" && document.visibilityState === "visible"
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setHomeSlide(homeSlide + 1);
}, 6500);
