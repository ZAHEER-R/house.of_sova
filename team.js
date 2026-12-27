"use strict";

(() => {
  const departments = {
    technical: { label: "Technical", email: "technicalheadsova@gmail.com", topics: ["Monitoring", "Bug", "Design", "Deployment", "Integration"] },
    management: { label: "Management", email: "managementheadsova@gmail.com", topics: ["Customer support", "Complaint", "Maintenance", "Follow-up"] },
    outreach: { label: "Outreach", email: "outreachheadsova@gmail.com", topics: ["Campaign", "Customer insight", "Trend", "Product feedback"] },
    finance: { label: "Finance", email: "financeheadsova@gmail.com", topics: ["Billing", "Payment", "Shiprocket", "Blue Dart", "Razorpay", "Inventory"] }
  };
  const app = document.getElementById("team-app");
  const toast = document.getElementById("team-toast");
  const productionAuthOrigin = "https://sova-store-e75d0.web.app";
  let client = null;
  let staff = null;
  let rows = [];
  let activities = [];
  let rewards = [];
  let support = [];
  let metrics = null;
  let pageError = "";
  let googleReady = false;
  let toastTimer;
  let loginLogged = false;

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
  const formatDate = (value) => value ? new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "—";
  const roleFromEmail = (email) => Object.entries(departments).find(([, info]) => info.email === String(email || "").trim().toLowerCase())?.[0] || "";

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  function selectedDomain() {
    return new URLSearchParams(window.location.search).get("domain") || "";
  }

  function loginView(message = "") {
    const selected = selectedDomain();
    app.innerHTML = `<section class="team-login-page"><a class="brand admin-brand" href="index.html"><span class="brand-word">S<span class="sova-face">o</span>va</span><span class="brand-caption">THOUGHTFULLY YOURS</span></a><div class="team-login-card"><span class="eyebrow">PRIVATE TEAM WORKSPACE</span><h1>Welcome, staff</h1><p>Choose your department and continue with its approved Google account.</p>${message ? `<p class="auth-error" role="alert">${esc(message)}</p>` : ""}${pageError ? `<p class="auth-error" role="alert">${esc(pageError)}</p>` : ""}<form id="team-login-form"><label>Domain<select name="domain" required><option value="">Choose your domain</option>${Object.entries(departments).map(([key, item]) => `<option value="${key}"${key === selected ? " selected" : ""}>${item.label}</option>`).join("")}</select></label><label>Email address<input type="email" name="email" placeholder="name@gmail.com" autocomplete="username" required></label><div class="team-password-note"><i class="fa-solid fa-shield-halved"></i><span>Sign-in is passwordless. Your approved Google account authenticates you securely.</span></div><button class="google-button" type="submit"${googleReady ? "" : " disabled"}><i class="fa-brands fa-google"></i> ${googleReady ? "Continue with Google" : "Google sign-in · Setup needed"}</button></form><p class="fine-print">Access is limited to the four approved team addresses. Need access restored? Contact the administrator. Google passwords and recovery are managed by Google.</p><a class="back-link" href="index.html"><i class="fa-solid fa-arrow-left"></i> Return to Sova</a></div></section>`;
  }

  function itemForm() {
    const options = departments[staff.department].topics;
    const amountField = staff.department === "finance"
      ? `<label>Amount (₹)<input name="amount" type="number" min="0" step="0.01"></label>`
      : "";
    const referenceField = staff.department === "finance" || staff.department === "management"
      ? `<label>Reference / order ID<input name="reference" maxlength="160"></label>`
      : "";
    return `<form id="team-item-form" class="team-work-form"><label>Category<select name="category">${options.map((option) => `<option value="${esc(option.toLowerCase().replaceAll(" ", "_"))}">${esc(option)}</option>`).join("")}</select></label><label>Title<input name="title" maxlength="160" required></label><label>Details<textarea name="details" rows="3" maxlength="5000"></textarea></label>${referenceField}${amountField}<label>Priority<select name="priority"><option value="normal">Normal</option><option value="high">High</option><option value="urgent">Urgent</option><option value="low">Low</option></select></label><button class="button button-dark">＋ Add ${staff.department === "finance" ? "record" : "work item"}</button></form>`;
  }

  function financeSummary() {
    if (!metrics) return `<p class="empty-note">Finance metrics are not available yet. Apply the latest database setup and refresh.</p>`;
    const methods = metrics.payments || [];
    return `<div class="team-stats"><article><span>Paid orders · 30 days</span><strong>${Number(metrics.paid_orders || 0)}</strong></article><article><span>Collected revenue</span><strong>${money(metrics.revenue)}</strong></article><article><span>Gateway fees + tax</span><strong>${money(Number(metrics.gateway_fees || 0) + Number(metrics.gateway_tax || 0))}</strong></article><article><span>Refunds</span><strong>${money(metrics.refunds)}</strong></article></div><section class="team-panel"><div class="section-title"><div><span class="eyebrow">PAYMENT MIX</span><h2>Recent payment methods</h2></div></div>${methods.map((row) => `<div class="team-data-row"><span>${esc(row.method)}</span><b>${Number(row.count)} orders</b></div>`).join("") || `<p class="empty-note">No paid orders recorded in the last 30 days.</p>`}<p class="fine-print">Aggregated order and fee data only. Customer identity and payment credentials are not shown in this workspace.</p></section>`;
  }

  function outreachSummary() {
    if (!metrics) return `<p class="empty-note">Outreach metrics are not available yet. Apply the latest database setup and refresh.</p>`;
    const best = metrics.top_products?.[0];
    const insight = best
      ? `“${esc(best.title)}” leads the 30-day paid-order mix. Try a clear product story or a helpful pairing, then compare results with the next period.`
      : "Once paid orders are recorded, this workspace will surface aggregate product trends to guide respectful campaign experiments.";
    return `<div class="team-stats"><article><span>Paid orders · 30 days</span><strong>${Number(metrics.paid_orders || 0)}</strong></article><article><span>Distinct purchasing customers</span><strong>${Number(metrics.customers || 0)}</strong></article><article><span>Collected revenue</span><strong>${money(metrics.revenue)}</strong></article></div><section class="team-panel"><div class="section-title"><div><span class="eyebrow">AUDIENCE INSIGHTS · AGGREGATED</span><h2>What customers are enjoying</h2></div></div>${(metrics.top_products || []).map((item) => `<div class="team-data-row"><span>${esc(item.title)} <small>${esc(item.category || "Collection")}</small></span><b>${Number(item.units)} sold · ${money(item.revenue)}</b></div>`).join("") || `<p class="empty-note">No sales trends to display yet.</p>`}<div class="team-insight"><b>Thoughtful next step</b><p>${insight}</p><small>Use helpful, honest messaging; avoid pressure tactics or sensitive personal targeting.</small></div></section>`;
  }

  function supportPanel() {
    if (staff.department !== "management") return "";
    const openRequests = support.filter((ticket) => ticket.status !== "resolved").length;
    return `<section class="team-panel"><div class="section-title"><div><span class="eyebrow">CUSTOMER CARE</span><h2>Customer requests</h2></div><span class="admin-record-count">${openRequests} open · ${support.length} total</span></div>${support.map((ticket) => `<article class="team-support-row"><div><b>${esc(ticket.subject)}</b><p>${esc(ticket.message)}</p><small>${esc(ticket.customer_name)} · <a href="mailto:${esc(ticket.customer_email)}">${esc(ticket.customer_email)}</a> · ${formatDate(ticket.created_at)}</small></div><label>Status<select data-support-status="${esc(ticket.id)}">${["open", "in_progress", "forwarded", "resolved"].map((status) => `<option value="${status}"${ticket.status === status ? " selected" : ""}>${status.replace("_", " ")}</option>`).join("")}</select></label><button class="button button-outline" data-action="forward-support" data-id="${esc(ticket.id)}"${ticket.status === "forwarded" ? " disabled" : ""}>Forward to technical</button></article>`).join("") || `<p class="empty-note">No customer requests yet. Website contact form submissions will appear here.</p>`}</section>`;
  }

  function renderDashboard() {
    const department = staff.department;
    const heading = {
      technical: ["TECHNICAL OPERATIONS", "Monitor the details that keep Sova running.", "Track bugs, design feedback, integrations and deployments."],
      finance: ["FINANCE & RECONCILIATION", "Keep the numbers considered and clear.", "Review billing records and aggregated payment performance."],
      management: ["CUSTOMER & BUSINESS OPERATIONS", "Make every customer feel looked after.", "Resolve support requests, maintenance tasks and cross-team handoffs."],
      outreach: ["CUSTOMER & PRODUCT INSIGHTS", "Find thoughtful ways to grow together.", "Use privacy-conscious purchase trends to plan useful campaigns."]
    }[department];
    const openCount = rows.filter((row) => row.status !== "done").length;
    const taskStats = `<div class="team-stats"><article><span>Open work items</span><strong>${openCount}</strong></article><article><span>In progress</span><strong>${rows.filter((row) => row.status === "in_progress").length}</strong></article><article><span>Completed</span><strong>${rows.filter((row) => row.status === "done").length}</strong></article></div>`;
    const statusOptions = (status) => ["open", "in_progress", "blocked", "done"].map((choice) => `<option value="${choice}"${choice === status ? " selected" : ""}>${choice.replace("_", " ")}</option>`).join("");
    const workItems = rows.map((row) => `<article class="team-work-row"><div><span class="team-pill">${esc(row.category.replaceAll("_", " "))}</span><h3>${esc(row.title)}</h3><p>${esc(row.details || "No details added.")}</p><small>${row.reference ? `Ref ${esc(row.reference)} · ` : ""}${row.amount !== null && row.amount !== undefined ? `${money(row.amount)} · ` : ""}${formatDate(row.created_at)}</small></div><label>Status<select data-work-status="${esc(row.id)}">${statusOptions(row.status)}</select></label><span class="team-priority team-priority-${esc(row.priority)}">${esc(row.priority)}</span></article>`).join("");
    const rewardsPanel = `<section class="team-panel"><div class="section-title"><div><span class="eyebrow">TEAM RECOGNITION</span><h2>Sales rewards</h2></div></div>${rewards.map((reward) => `<div class="team-data-row"><span>${Number(reward.sales_count)} / ${Number(reward.sales_target)} qualifying sales · ${reward.status === "issued" ? "50% coupon issued" : "In progress"}</span><b>${reward.coupon_code ? `<code>${esc(reward.coupon_code)}</code> <button class="underlink" data-action="copy-team-coupon" data-code="${esc(reward.coupon_code)}">Copy</button>` : "Keep going"}</b></div>`).join("") || `<p class="empty-note">Your administrator will add a sales target here when a reward cycle begins.</p>`}<p class="fine-print">The 50% reward is personal to this signed-in email and expires after 90 days.</p></section>`;
    const activityPanel = `<section class="team-panel"><div class="section-title"><div><span class="eyebrow">YOUR TEAM ACTIVITY</span><h2>Recent updates</h2></div></div>${activities.map((item) => `<div class="team-data-row"><span>${esc(item.action)} · ${esc(item.entity_type.replaceAll("_", " "))}</span><small>${formatDate(item.created_at)}</small></div>`).join("") || `<p class="empty-note">Updates made in this workspace will appear here.</p>`}</section>`;
    const operationalPanel = department === "finance" ? financeSummary() : department === "outreach" ? outreachSummary() : "";
    app.innerHTML = `<section class="team-workspace"><header class="team-topbar"><a class="brand" href="index.html"><span class="brand-word">S<span class="sova-face">o</span>va</span><span class="brand-caption">THOUGHTFULLY YOURS</span></a><div><span class="team-pill">${esc(departments[department].label)} team</span><span class="team-user">${esc(staff.email)}</span><button class="button button-outline" data-action="team-signout">Sign out</button></div></header><section class="team-heading"><span class="eyebrow">${esc(heading[0])}</span><h1>${esc(heading[1])}</h1><p>${esc(heading[2])}</p></section><div class="team-content">${pageError ? `<div class="auth-error" role="alert">${esc(pageError)}</div>` : ""}${department === "finance" || department === "outreach" ? operationalPanel : taskStats}${department === "finance" || department === "outreach" ? taskStats : ""}${supportPanel()}<section class="team-panel"><div class="section-title"><div><span class="eyebrow">${department === "finance" ? "RECORDS & RECONCILIATION" : department === "technical" ? "TECHNICAL QUEUE" : department === "management" ? "SERVICE DESK" : "CAMPAIGN & RESEARCH LOG"}</span><h2>${department === "finance" ? "Billing records" : department === "technical" ? "Monitoring & issues" : department === "management" ? "Operations board" : "Customer insights"}</h2></div><span class="admin-record-count">${rows.length} records</span></div>${itemForm()}<div class="team-work-list">${workItems || `<p class="empty-note">Your board is clear. Add a record above when work comes in.</p>`}</div></section>${rewardsPanel}${activityPanel}<p class="fine-print team-privacy-note">Only your department’s workspace is accessible to this account. Admin supervises access and activity.</p></div></section>`;
  }

  function render() {
    if (!staff) {
      loginView();
      return;
    }
    renderDashboard();
  }

  async function loadWorkspace() {
    if (!staff || !client) return;
    pageError = "";
    const requests = [
      client.from("team_work_items").select("id,department,category,title,details,status,priority,reference,amount,created_at").eq("department", staff.department).order("created_at", { ascending: false }).limit(100),
      client.from("team_activity").select("id,action,entity_type,created_at").eq("department", staff.department).order("created_at", { ascending: false }).limit(12),
      client.from("team_rewards").select("id,sales_count,sales_target,coupon_code,status,created_at").eq("staff_email", staff.email).order("created_at", { ascending: false }).limit(10)
    ];
    const [workResult, activityResult, rewardResult] = await Promise.all(requests);
    for (const result of [workResult, activityResult, rewardResult]) {
      if (result.error) {
        pageError = `Workspace records could not be loaded: ${result.error.message}`;
        render();
        return;
      }
    }
    rows = workResult.data || [];
    activities = activityResult.data || [];
    rewards = rewardResult.data || [];
    if (staff.department === "management") {
      const result = await client.from("support_inbox").select("id,customer_name,customer_email,subject,message,status,created_at").order("created_at", { ascending: false }).limit(100);
      if (result.error) pageError = `Customer requests could not be loaded: ${result.error.message}`;
      else support = result.data || [];
    }
    if (staff.department === "finance") {
      const result = await client.rpc("team_finance_metrics");
      if (result.error) pageError = `Finance summary could not be loaded: ${result.error.message}`;
      else metrics = result.data;
    }
    if (staff.department === "outreach") {
      const result = await client.rpc("team_outreach_metrics");
      if (result.error) pageError = `Outreach insights could not be loaded: ${result.error.message}`;
      else metrics = result.data;
    }
    render();
  }

  async function verifySession(session) {
    if (!session?.user || !client) {
      staff = null;
      loginLogged = false;
      render();
      return;
    }
    pageError = "";
    const result = await client.rpc("team_current_role");
    if (result.error) {
      staff = null;
      pageError = `Could not verify team access: ${result.error.message}. Apply the latest supabase-setup.sql.`;
      render();
      return;
    }
    const current = Array.isArray(result.data) ? result.data[0] : result.data;
    const actualDepartment = current?.department;
    if (!actualDepartment || roleFromEmail(session.user.email) !== actualDepartment) {
      staff = null;
      loginLogged = false;
      pageError = "This Google account is not an active, approved Sova team account.";
      render();
      return;
    }
    const requested = selectedDomain();
    if (requested && requested !== actualDepartment) {
      staff = null;
      loginLogged = false;
      pageError = `This account is approved for the ${departments[actualDepartment].label.toLowerCase()} domain only.`;
      render();
      return;
    }
    staff = { email: current.email, department: actualDepartment };
    if (!loginLogged) {
      const logResult = await client.rpc("log_team_login");
      if (logResult.error) {
        pageError = `Sign-in succeeded, but the activity could not be recorded: ${logResult.error.message}`;
      } else {
        loginLogged = true;
      }
    }
    const activityError = pageError;
    await loadWorkspace();
    if (activityError) {
      pageError = activityError;
      render();
    }
  }

  app.addEventListener("submit", async (event) => {
    const form = event.target;
    if (form.id === "team-login-form") {
      event.preventDefault();
      const data = new FormData(form);
      const department = String(data.get("domain") || "");
      const email = String(data.get("email") || "").trim().toLowerCase();
      if (!departments[department]) { notify("Choose your team domain first."); return; }
      if (roleFromEmail(email) !== department) {
        notify("This email address is not authorized for the selected domain.");
        return;
      }
      if (!["http:", "https:"].includes(window.location.protocol)) {
        notify("Team sign-in requires HTTPS or localhost.");
        return;
      }
      const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
      const redirectOrigin = isLocal ? productionAuthOrigin : window.location.origin;
      const redirectTo = new URL(window.location.pathname, redirectOrigin);
      redirectTo.searchParams.set("domain", department);
      try {
        const result = await window.SovaAuth.signInWithGoogle(client, redirectTo.toString(), { prompt: "select_account" });
        if (result.error) notify(result.error.message);
      } catch (error) {
        console.error("Could not start team Google sign-in.", error);
        notify(error.message || "Google sign-in could not start. Check the Supabase Google provider setup.");
      }
      return;
    }
    if (form.id !== "team-item-form") return;
    event.preventDefault();
    const data = new FormData(form);
    const item = {
      department: staff.department,
      category: String(data.get("category") || ""),
      title: String(data.get("title") || "").trim(),
      details: String(data.get("details") || "").trim(),
      reference: String(data.get("reference") || "").trim() || null,
      amount: String(data.get("amount") || "") ? Number(data.get("amount")) : null,
      priority: String(data.get("priority") || "normal")
    };
    const result = await client.from("team_work_items").insert(item);
    if (result.error) { notify(`Could not add this record: ${result.error.message}`); return; }
    form.reset();
    await loadWorkspace();
    notify("Workspace record saved.");
  });

  app.addEventListener("change", async (event) => {
    const workId = event.target.dataset.workStatus;
    if (workId) {
      const { error } = await client.from("team_work_items").update({
        status: event.target.value,
        updated_at: new Date().toISOString()
      }).eq("id", workId);
      if (error) notify(`Could not update this item: ${error.message}`);
      else await loadWorkspace();
      return;
    }
    const ticketId = event.target.dataset.supportStatus;
    if (ticketId) {
      const { error } = await client.from("support_inbox").update({
        status: event.target.value,
        updated_at: new Date().toISOString()
      }).eq("id", ticketId);
      if (error) notify(`Could not update this request: ${error.message}`);
      else await loadWorkspace();
    }
  });

  app.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "team-signout") {
      const { error } = await client.auth.signOut();
      if (error) notify(`Could not sign out: ${error.message}`);
      else {
        staff = null;
        loginLogged = false;
        rows = [];
        activities = [];
        rewards = [];
        render();
      }
      return;
    }
    if (button.dataset.action === "copy-team-coupon") {
      const code = button.dataset.code || "";
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(code);
          notify("Your 50% Sova reward code was copied.");
        } catch (error) {
          console.error("Could not copy the Sova team coupon.", error);
          notify(`Copy your coupon code: ${code}`);
        }
      } else {
        notify(`Your 50% Sova reward code: ${code}`);
      }
      return;
    }
    if (button.dataset.action === "forward-support") {
      const ticket = support.find((item) => item.id === button.dataset.id);
      if (!ticket) { notify("That customer request is no longer available."); return; }
      const insert = await client.from("team_work_items").insert({
        department: "technical",
        category: "forwarded",
        title: `Customer issue: ${ticket.subject}`,
        details: `Forwarded by management for technical review. Support reference: ${ticket.id}.\n\n${ticket.message}`,
        reference: ticket.id,
        priority: "high"
      });
      if (insert.error) { notify(`Could not forward this request: ${insert.error.message}`); return; }
      const update = await client.from("support_inbox").update({ status: "forwarded", updated_at: new Date().toISOString() }).eq("id", ticket.id);
      if (update.error) { notify(`The technical ticket was created, but the support status could not be updated: ${update.error.message}`); }
      else notify("Customer request forwarded to the technical queue.");
      await loadWorkspace();
    }
  });

  async function initialize() {
    const config = window.SOVA_SUPABASE_CONFIG;
    if (!config?.url || !config?.anonKey || !window.supabase?.createClient || !window.SovaAuth) {
      pageError = "Team sign-in is unavailable because Supabase is not configured.";
      render();
      return;
    }
    client = window.supabase.createClient(config.url, config.anonKey);
    try {
      const response = await fetch(`${config.url}/auth/v1/settings`, { headers: { apikey: config.anonKey } });
      if (!response.ok) throw new Error(`Supabase sign-in settings returned HTTP ${response.status}.`);
      const settings = await response.json();
      googleReady = settings.external?.google === true;
      if (!googleReady) pageError = "Google sign-in is not enabled in Supabase Authentication → Providers.";
    } catch (error) {
      pageError = error.message || "Could not verify Google sign-in setup.";
      console.error("Could not check team Google sign-in configuration.", error);
    }
    const sessionResult = await window.SovaAuth.getSession(client);
    if (sessionResult.error) {
      pageError = `Could not check your sign-in: ${sessionResult.error.message}`;
      render();
      return;
    }
    client.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED" || event === "SIGNED_OUT") {
        setTimeout(() => void verifySession(session), 0);
      }
    });
    await verifySession(sessionResult.data?.session);
  }

  render();
  void initialize();
})();
