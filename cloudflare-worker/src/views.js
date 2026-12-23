import { escapeHtml } from "./auth.js";

function formatMoney(val) {
  const num = Number(val || 0);
  return num.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function padId(id, len) {
  return String(id ?? 0).padStart(len, "0");
}

function formatDateYmd(dateStr) {
  if (!dateStr) return new Date().toISOString().slice(0, 10);
  return String(dateStr).slice(0, 10);
}

function formatDateTimeYmdHi() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const hh = String(now.getUTCHours()).padStart(2, "0");
  const mm = String(now.getUTCMinutes()).padStart(2, "0");
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

function toTitleCase(str) {
  return String(str || "")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function getInitials(name) {
  const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const FAVICON_TAGS = `<link rel="icon" type="image/png" href="/favicon.png?v=2" /><link rel="shortcut icon" type="image/png" href="/favicon.png?v=2" /><link rel="apple-touch-icon" href="/favicon.png?v=2" />`;

const POS_THEME_HEAD = `
${FAVICON_TAGS}
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --ml-bg: #f4f7f5;
    --ml-surface: #ffffff;
    --ml-dark: #0f172a;
    --ml-dark-2: #1e293b;
    --ml-green: #16a34a;
    --ml-green-hover: #15803d;
    --ml-green-bright: #22c55e;
    --ml-green-soft: #ecfdf5;
    --ml-green-border: #bbf7d0;
    --ml-border: #e2e8f0;
    --ml-text: #0f172a;
    --ml-muted: #64748b;
  }
  body {
    background-color: var(--ml-bg) !important;
    background-image: radial-gradient(rgba(15, 23, 42, 0.045) 1px, transparent 1px) !important;
    background-size: 22px 22px !important;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif !important;
    color: var(--ml-text) !important;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }
  h1, h2, h3, h4, .ml-heading {
    font-family: "Poppins", "Inter", sans-serif;
    letter-spacing: -0.02em;
  }
  /* Navbar */
  .ml-navbar {
    background: var(--ml-dark) !important;
    border-bottom: 1px solid rgba(34, 197, 94, 0.22);
    padding: 0.65rem 1.25rem;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.14);
  }
  .ml-navbar .navbar-brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0;
  }
  .ml-navbar .navbar-brand img {
    height: 36px;
    width: auto;
    transition: transform 0.25s ease;
  }
  .ml-navbar .navbar-brand:hover img {
    transform: scale(1.04);
  }
  .ml-role-pill {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.22rem 0.6rem;
    border-radius: 999px;
    background: rgba(34, 197, 94, 0.16);
    color: #86efac;
    border: 1px solid rgba(34, 197, 94, 0.3);
  }
  .ml-navbar .nav-link {
    color: rgba(241, 245, 249, 0.8) !important;
    font-weight: 500;
    font-size: 0.9rem;
    padding: 0.45rem 0.9rem !important;
    border-radius: 10px;
    border-bottom: none !important;
    transition: background-color 0.2s ease, color 0.2s ease;
  }
  .ml-navbar .nav-link:hover {
    color: #ffffff !important;
    background: rgba(255, 255, 255, 0.08);
    transform: none !important;
  }
  .ml-navbar .nav-link.active {
    color: #86efac !important;
    background: rgba(34, 197, 94, 0.16);
    font-weight: 600;
  }
  .ml-logout-btn {
    color: #fca5a5 !important;
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid rgba(239, 68, 68, 0.25);
    border-radius: 10px;
    padding: 0.42rem 0.9rem !important;
    font-size: 0.875rem;
    font-weight: 600;
    transition: all 0.2s ease;
  }
  .ml-logout-btn:hover {
    background: #ef4444 !important;
    color: #ffffff !important;
    border-color: #ef4444;
  }
  /* Cards & Panels */
  .ml-card {
    background: var(--ml-surface) !important;
    border: 1px solid var(--ml-border) !important;
    border-radius: 16px !important;
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.04) !important;
    transform: none !important;
    overflow: hidden;
  }
  .ml-card:hover {
    transform: none !important;
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.04) !important;
  }
  .ml-card-header {
    background: #ffffff;
    border-bottom: 1px solid var(--ml-border);
    padding: 1rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .ml-card-title {
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--ml-text);
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.55rem;
  }
  .ml-icon-dot {
    width: 32px;
    height: 32px;
    border-radius: 9px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--ml-green-soft);
    color: var(--ml-green);
    flex-shrink: 0;
  }
  .ml-icon-dot.slate {
    background: #f1f5f9;
    color: #334155;
  }
  /* Hero Banner */
  .ml-hero {
    background: radial-gradient(circle at 85% 20%, rgba(34, 197, 94, 0.22), transparent 52%),
                linear-gradient(135deg, #0f172a 0%, #132234 100%);
    border-radius: 20px;
    padding: 2.25rem 2.5rem;
    color: #ffffff;
    box-shadow: 0 14px 34px rgba(15, 23, 42, 0.14);
    border: 1px solid rgba(255, 255, 255, 0.06);
  }
  .ml-hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    background: rgba(34, 197, 94, 0.16);
    border: 1px solid rgba(34, 197, 94, 0.35);
    color: #86efac;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  /* Stat Cards */
  .ml-stat-card {
    background: #ffffff;
    border: 1px solid var(--ml-border);
    border-radius: 16px;
    padding: 1.25rem 1.35rem;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
    height: 100%;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }
  .ml-stat-card:hover {
    border-color: var(--ml-green-border);
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
  }
  .ml-stat-label {
    font-size: 0.78rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--ml-muted);
  }
  .ml-stat-value {
    font-family: "Poppins", sans-serif;
    font-size: 1.65rem;
    font-weight: 700;
    color: var(--ml-text);
    font-variant-numeric: tabular-nums;
    margin-top: 0.35rem;
    line-height: 1.2;
  }
  /* Quick Action Cards */
  .ml-action-card {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    background: #ffffff;
    border: 1px solid var(--ml-border);
    border-radius: 16px;
    padding: 1.35rem;
    text-decoration: none;
    color: var(--ml-text);
    height: 100%;
    transition: all 0.2s ease;
  }
  .ml-action-card:hover {
    border-color: var(--ml-green);
    transform: translateY(-3px);
    box-shadow: 0 12px 24px rgba(22, 163, 74, 0.1);
    color: var(--ml-text);
  }
  .ml-action-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--ml-green-soft);
    color: var(--ml-green);
    flex-shrink: 0;
  }
  /* Buttons */
  .btn-ml-primary {
    background-color: var(--ml-green) !important;
    border: 1px solid var(--ml-green) !important;
    color: #ffffff !important;
    font-weight: 600;
    border-radius: 11px;
    padding: 0.58rem 1.15rem;
    transition: all 0.18s ease;
  }
  .btn-ml-primary:hover {
    background-color: var(--ml-green-hover) !important;
    border-color: var(--ml-green-hover) !important;
    color: #ffffff !important;
    box-shadow: 0 6px 16px rgba(22, 163, 74, 0.25);
  }
  .btn-ml-ghost {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #ffffff;
    font-weight: 600;
    border-radius: 11px;
    padding: 0.58rem 1.15rem;
    transition: all 0.18s ease;
  }
  .btn-ml-ghost:hover {
    background: rgba(255, 255, 255, 0.18);
    color: #ffffff;
  }
  .btn-ml-soft {
    background: var(--ml-green-soft);
    border: 1px solid var(--ml-green-border);
    color: var(--ml-green-hover);
    font-weight: 600;
    border-radius: 9px;
    transition: all 0.18s ease;
  }
  .btn-ml-soft:hover {
    background: var(--ml-green);
    border-color: var(--ml-green);
    color: #ffffff;
  }
  .btn-ml-edit {
    background: #f1f5f9;
    border: 1px solid #e2e8f0;
    color: #334155;
    font-weight: 600;
    font-size: 0.8rem;
    border-radius: 8px;
    padding: 0.32rem 0.7rem;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    transition: all 0.15s ease;
  }
  .btn-ml-edit:hover {
    background: #e2e8f0;
    color: #0f172a;
  }
  .btn-ml-delete {
    background: #fef2f2;
    border: 1px solid #fecaca;
    color: #dc2626;
    font-weight: 600;
    font-size: 0.8rem;
    border-radius: 8px;
    padding: 0.32rem 0.7rem;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    transition: all 0.15s ease;
  }
  .btn-ml-delete:hover {
    background: #dc2626;
    border-color: #dc2626;
    color: #ffffff;
  }
  /* Tables */
  .ml-table {
    margin-bottom: 0;
  }
  .ml-table thead th {
    background: #f8fafc !important;
    color: #64748b !important;
    font-size: 0.74rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    border-bottom: 1px solid var(--ml-border) !important;
    padding: 0.85rem 1.15rem !important;
    white-space: nowrap;
  }
  .ml-table tbody td {
    padding: 0.9rem 1.15rem !important;
    vertical-align: middle;
    border-bottom: 1px solid #f1f5f9;
    color: var(--ml-text);
    font-size: 0.9rem;
    font-variant-numeric: tabular-nums;
  }
  .ml-table tbody tr:last-child td {
    border-bottom: none;
  }
  .ml-table tbody tr:hover {
    background-color: #f8fafc !important;
  }
  .ml-avatar {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: var(--ml-green-soft);
    color: var(--ml-green-hover);
    font-weight: 700;
    font-size: 0.78rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .ml-id-pill {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-weight: 600;
    font-size: 0.82rem;
    background: #f1f5f9;
    color: #334155;
    padding: 0.25rem 0.55rem;
    border-radius: 7px;
  }
  .ml-empty {
    text-align: center;
    padding: 3rem 1.5rem;
    color: var(--ml-muted);
  }
  .ml-empty-icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    background: #f1f5f9;
    color: #94a3b8;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.85rem;
  }
  /* Forms & Modals */
  .form-control, .form-select {
    border-radius: 10px;
    border-color: #cbd5e1;
    padding: 0.55rem 0.85rem;
    font-size: 0.92rem;
  }
  .form-control:focus, .form-select:focus {
    border-color: var(--ml-green);
    box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.14);
  }
  .modal-content {
    border: none !important;
    border-radius: 18px !important;
    box-shadow: 0 24px 50px rgba(15, 23, 42, 0.22) !important;
    overflow: hidden;
  }
  .modal-header {
    background: #ffffff;
    border-bottom: 1px solid var(--ml-border);
    padding: 1.15rem 1.4rem;
  }
  .modal-body {
    padding: 1.35rem 1.4rem;
  }
  .modal-footer {
    background: #f8fafc !important;
    border-top: 1px solid var(--ml-border);
    padding: 0.95rem 1.4rem;
  }
  /* Pagination */
  .pagination {
    gap: 4px;
    margin: 0 !important;
  }
  .pagination .page-link {
    border: 1px solid var(--ml-border);
    color: #334155;
    border-radius: 8px !important;
    padding: 0.35rem 0.72rem;
    font-size: 0.85rem;
    font-weight: 600;
    margin: 0 !important;
  }
  .pagination .page-link:hover {
    background: var(--ml-green-soft) !important;
    border-color: var(--ml-green-border) !important;
    color: var(--ml-green-hover) !important;
  }
  .pagination .page-item.active .page-link {
    background: var(--ml-green) !important;
    border-color: var(--ml-green) !important;
    color: #ffffff !important;
  }
  /* POS specific */
  .ml-total-box {
    background: var(--ml-green-soft);
    border: 1px solid var(--ml-green-border);
    border-radius: 14px;
    padding: 1rem 1.15rem;
  }
  .ml-change-box {
    background: #f8fafc;
    border: 1px solid var(--ml-border);
    border-radius: 12px;
    padding: 0.75rem 1rem;
  }
  .ml-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: #f8fafc;
    border: 1px solid var(--ml-border);
    color: var(--ml-text);
    border-radius: 999px;
    padding: 0.32rem 0.75rem;
    font-size: 0.8rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .ml-chip:hover {
    background: var(--ml-green-soft);
    border-color: var(--ml-green);
    color: var(--ml-green-hover);
  }
  .ml-chip-price {
    color: var(--ml-green-hover);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .ml-page-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  .ml-count-badge {
    font-size: 0.78rem;
    font-weight: 600;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    background: var(--ml-green-soft);
    color: var(--ml-green-hover);
    border: 1px solid var(--ml-green-border);
  }
</style>`;

function renderPagination(basePath, page, totalPages) {
  if (totalPages <= 1) return "";
  const items = [];

  const prevDisabled = page <= 1 ? " disabled" : "";
  const prevHref = page > 1 ? `${basePath}?page=${page - 1}` : "#";
  items.push(
    `<li class="page-item${prevDisabled}"><a class="page-link" href="${prevHref}" aria-label="Previous">&laquo;</a></li>`,
  );

  for (let p = 1; p <= totalPages; p++) {
    const active = p === page ? " active" : "";
    items.push(
      `<li class="page-item${active}"><a class="page-link" href="${basePath}?page=${p}">${p}</a></li>`,
    );
  }

  const nextDisabled = page >= totalPages ? " disabled" : "";
  const nextHref = page < totalPages ? `${basePath}?page=${page + 1}` : "#";
  items.push(
    `<li class="page-item${nextDisabled}"><a class="page-link" href="${nextHref}" aria-label="Next">&raquo;</a></li>`,
  );

  return `<nav><ul class="pagination mb-0">${items.join("")}</ul></nav>`;
}

function adminNavbar(activePath = "") {
  const act = (p) => (activePath === p ? " active" : "");
  return `<nav class="navbar navbar-expand-lg navbar-dark ml-navbar sticky-top">
            <div class="container-xl">
                <a class="navbar-brand" href="/admin-dashboard">
                    <img src="/assets/img/logo/logo.png?v=2" alt="m-loot POS" />
                    <span class="ml-role-pill">Admin</span>
                </a>
                <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto align-items-lg-center gap-1 mt-2 mt-lg-0">
                        <li class="nav-item"><a class="nav-link${act("/admin-dashboard")}" href="/admin-dashboard">Dashboard</a></li>
                        <li class="nav-item"><a class="nav-link${act("/register")}" href="/register">Users</a></li>
                        <li class="nav-item"><a class="nav-link${act("/customers-admin")}" href="/customers-admin">Customers</a></li>
                        <li class="nav-item"><a class="nav-link${act("/products")}" href="/products">Products</a></li>
                        <li class="nav-item"><a class="nav-link${act("/sales-admin")}" href="/sales-admin">Sales</a></li>
                        <li class="nav-item ms-lg-2"><a class="nav-link ml-logout-btn" href="/logout">Logout</a></li>
                    </ul>
                </div>
            </div>
        </nav>`;
}

function cashierNavbar(activePath = "") {
  const act = (p) => (activePath === p ? " active" : "");
  return `<nav class="navbar navbar-expand-lg navbar-dark ml-navbar sticky-top">
            <div class="container-xl">
                <a class="navbar-brand" href="/cashier-dashboard">
                    <img src="/assets/img/logo/logo.png?v=2" alt="m-loot POS" />
                    <span class="ml-role-pill">Cashier</span>
                </a>
                <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto align-items-lg-center gap-1 mt-2 mt-lg-0">
                        <li class="nav-item"><a class="nav-link${act("/cashier-dashboard")}" href="/cashier-dashboard">Dashboard</a></li>
                        <li class="nav-item"><a class="nav-link${act("/start-new-sale")}" href="/start-new-sale">New Sale</a></li>
                        <li class="nav-item"><a class="nav-link${act("/customers-cashier")}" href="/customers-cashier">Customers</a></li>
                        <li class="nav-item"><a class="nav-link${act("/sales-cashier")}" href="/sales-cashier">Sales History</a></li>
                        <li class="nav-item ms-lg-2"><a class="nav-link ml-logout-btn" href="/logout">Logout</a></li>
                    </ul>
                </div>
            </div>
        </nav>`;
}

function renderAlert(flash) {
  if (!flash || (!flash.error && !flash.success)) return "";
  const isErr = Boolean(flash.error);
  const cls = isErr ? "alert-danger" : "alert-success";
  const msg = flash.error || flash.success;
  return `<div class="container-xl mt-3">
            <div class="alert ${cls} alert-dismissible fade show border-0 shadow-sm rounded-3 mb-0" role="alert">
                <strong>${isErr ? "Error:" : "Success:"}</strong> ${escapeHtml(msg)}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        </div>`;
}

const AUTH_LIVE_BG_CSS = `
<style>
  .ml-auth-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    background: radial-gradient(circle at 20% 20%, #0d1a14 0%, #070b0f 55%, #05080b 100%);
  }
  .ml-auth-grid {
    position: absolute;
    inset: -60px;
    background-image:
      linear-gradient(rgba(74, 222, 128, 0.055) 1px, transparent 1px),
      linear-gradient(90deg, rgba(74, 222, 128, 0.055) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.85) 20%, transparent 80%);
    -webkit-mask-image: radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.85) 20%, transparent 80%);
    animation: mlGridDrift 28s linear infinite;
  }
  @keyframes mlGridDrift {
    0% { transform: translate3d(0, 0, 0); }
    100% { transform: translate3d(48px, 48px, 0); }
  }
  .ml-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(85px);
    opacity: 0.42;
    will-change: transform;
  }
  .ml-orb-1 {
    width: 460px;
    height: 460px;
    top: -120px;
    left: -80px;
    background: radial-gradient(circle, rgba(34, 197, 94, 0.65), rgba(16, 185, 129, 0.05) 70%);
    animation: mlOrb1 18s ease-in-out infinite alternate;
  }
  .ml-orb-2 {
    width: 520px;
    height: 520px;
    bottom: -160px;
    right: -100px;
    background: radial-gradient(circle, rgba(110, 179, 53, 0.55), rgba(22, 163, 74, 0.04) 70%);
    animation: mlOrb2 22s ease-in-out infinite alternate;
  }
  .ml-orb-3 {
    width: 340px;
    height: 340px;
    top: 42%;
    left: 38%;
    background: radial-gradient(circle, rgba(52, 211, 153, 0.35), transparent 70%);
    animation: mlOrb3 15s ease-in-out infinite alternate;
  }
  @keyframes mlOrb1 {
    0% { transform: translate3d(0, 0, 0) scale(1); }
    100% { transform: translate3d(110px, 75px, 0) scale(1.16); }
  }
  @keyframes mlOrb2 {
    0% { transform: translate3d(0, 0, 0) scale(1); }
    100% { transform: translate3d(-120px, -85px, 0) scale(1.12); }
  }
  @keyframes mlOrb3 {
    0% { transform: translate3d(-40px, 20px, 0) scale(0.92); }
    100% { transform: translate3d(60px, -60px, 0) scale(1.18); }
  }
  #mlLiveCanvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
  }
  body > section {
    position: relative;
    z-index: 2;
  }
  .ml-auth-divider {
    height: 2px;
    border: none !important;
    background: linear-gradient(90deg, transparent, rgba(74, 222, 128, 0.7), rgba(142, 216, 44, 0.9), transparent);
    background-size: 200% 100%;
    animation: mlShimmer 4s linear infinite;
    opacity: 0.85;
  }
  @keyframes mlShimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  .ml-live-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.32rem 0.85rem;
    border-radius: 999px;
    background: rgba(34, 197, 94, 0.12);
    border: 1px solid rgba(74, 222, 128, 0.3);
    color: #86efac;
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    backdrop-filter: blur(8px);
  }
  .ml-live-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 10px #4ade80;
    animation: mlPulse 2s ease-in-out infinite;
  }
  @keyframes mlPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.45; transform: scale(1.35); }
  }
  @media (prefers-reduced-motion: reduce) {
    .ml-auth-grid, .ml-orb, .ml-auth-divider, .ml-live-dot { animation: none !important; }
  }
</style>`;

const AUTH_LIVE_BG_HTML = `
<div class="ml-auth-bg" aria-hidden="true">
  <div class="ml-auth-grid"></div>
  <div class="ml-orb ml-orb-1"></div>
  <div class="ml-orb ml-orb-2"></div>
  <div class="ml-orb ml-orb-3"></div>
  <canvas id="mlLiveCanvas"></canvas>
</div>
<script>
(function () {
  const canvas = document.getElementById("mlLiveCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, dpr = 1;
  const mouse = { x: -9999, y: -9999, active: false };
  const palette = ["rgba(74,222,128,", "rgba(134,239,172,", "rgba(142,216,44,", "rgba(255,255,255,"];
  const nodes = [];
  const sparks = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function init() {
    resize();
    nodes.length = 0;
    sparks.length = 0;
    const count = Math.max(36, Math.min(72, Math.floor((w * h) / 22000)));
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        r: 1.4 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        col: palette[i % palette.length],
      });
    }
    for (let i = 0; i < 24; i++) {
      sparks.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vy: -(0.25 + Math.random() * 0.55),
        vx: (Math.random() - 0.5) * 0.2,
        r: 0.9 + Math.random() * 1.5,
        a: 0.15 + Math.random() * 0.45,
      });
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });
  window.addEventListener("mouseleave", function () { mouse.active = false; });

  function draw(t) {
    ctx.clearRect(0, 0, w, h);

    if (mouse.active) {
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 210);
      grad.addColorStop(0, "rgba(74, 222, 128, 0.13)");
      grad.addColorStop(1, "rgba(74, 222, 128, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 210, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      if (!reduced) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
        if (s.x < -10) s.x = w + 10;
        if (s.x > w + 10) s.x = -10;
      }
      ctx.fillStyle = "rgba(134, 239, 172, " + s.a.toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const linkDist = 145;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reduced) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      const pulse = 0.45 + 0.35 * Math.sin(t * 0.002 + n.phase);
      ctx.fillStyle = n.col + pulse.toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x, dy = n.y - m.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < linkDist * linkDist) {
          const alpha = (1 - Math.sqrt(d2) / linkDist) * 0.22;
          ctx.strokeStyle = "rgba(74, 222, 128, " + alpha.toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      if (mouse.active) {
        const mdx = n.x - mouse.x, mdy = n.y - mouse.y;
        const md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < 185) {
          const alpha = (1 - md / 185) * 0.42;
          ctx.strokeStyle = "rgba(134, 239, 172, " + alpha.toFixed(3) + ")";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    if (!reduced) requestAnimationFrame(draw);
  }

  init();
  requestAnimationFrame(draw);
})();
</script>`;

export function renderLogin(flash = {}, showRegisterLink = false) {
  const errors = flash.errors || {};
  const old = flash.old || {};
  return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta http-equiv="X-UA-Compatible" content="ie=edge" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/login-9.css" />
        <link href="/assets/css/auth-customize.css" rel="stylesheet" />
        <title>Login — m-loot POS</title>
        ${FAVICON_TAGS}
        <style>body { background: #070b0f !important; height: auto !important; min-height: 100vh; }</style>
        ${AUTH_LIVE_BG_CSS}
    </head>
    <body>
        ${AUTH_LIVE_BG_HTML}
        <section class="bg-primary py-3 py-md-5 py-xl-8">
            <div class="container">
                <div class="row gy-4 align-items-center">
                    <div class="col-12 col-md-6 col-xl-7">
                        <div class="d-flex justify-content-center text-bg-primary">
                            <div class="col-12 col-xl-9">
                                <div class="mb-3"><span class="ml-live-pill"><span class="ml-live-dot"></span>Live POS Terminal</span></div>
                                <img class="img-fluid rounded mb-4 logo-animate" src="/assets/img/logo/logo.png?v=2" alt="O-LOOT LOGO" />
                                <hr class="ml-auth-divider mb-4" />
                                <h2 class="h1 mb-4 text-oloot-green">Get The Good <span class="text-nowrap">O&#8209;LOOT</span></h2>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 col-md-6 col-xl-5">
                        <div class="card border-0 rounded-4">
                            <div class="card-body p-3 p-md-4 p-xl-5">
                                <div class="row">
                                    <div class="col-12">
                                        <div class="mb-4">
                                            <h2 class="h3">Login</h2>
                                            <h3 class="fs-6 fw-normal text-secondary m-0">Enter your details to login.</h3>
                                        </div>
                                    </div>
                                </div>
                                ${flash.success ? `<div class="alert alert-success">${escapeHtml(flash.success)}</div>` : ""}
                                ${flash.error ? `<div class="alert alert-danger">${escapeHtml(flash.error)}</div>` : ""}
                                <form action="/login" method="POST">
                                    <div class="row gy-3 overflow-hidden">
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input type="text" class="form-control" name="login" id="userName" placeholder="Username or Email" value="${escapeHtml(old.login || "")}" required autocomplete="username" />
                                                <label for="userName" class="form-label">Username or Email</label>
                                                ${errors.login ? `<small class="text-danger">${escapeHtml(errors.login)}</small>` : ""}
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input type="password" class="form-control" name="password" id="password" value="" placeholder="Password" required autocomplete="current-password" />
                                                <label for="password" class="form-label">Password</label>
                                                ${errors.password ? `<small class="text-danger">${escapeHtml(errors.password)}</small>` : ""}
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="d-grid">
                                                <button class="btn btn-primary btn-lg" type="submit">Log in</button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                                <div class="row"><div class="col-12"><div class="d-flex justify-content-md-end mt-4"><p class="m-0 text-secondary text-center small">${showRegisterLink ? `First time setup? <a href="/register" class="link-primary text-decoration-none fw-semibold">Create Admin Account</a>` : `Don't have an account? <a href="/register" class="link-primary text-decoration-none fw-semibold">Register</a>`}</p></div></div></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </body>
</html>`;
}

export function renderRegister({ cashiers, page, totalPages, adminTotal = 0, user, flash = {} }) {
  const errors = flash.errors || {};
  const old = flash.old || {};

  const rows =
    cashiers.length > 0
      ? cashiers
          .map(
            (c) => `<tr>
                <td class="text-white-50 font-monospace small">#${escapeHtml(c.id)}</td>
                <td>
                    <div class="fw-semibold text-white">${escapeHtml(c.username)}</div>
                    <div class="small text-white-50">${escapeHtml(toTitleCase(c.fullname))}</div>
                </td>
                <td class="small text-white-50" style="word-break:break-word;">${escapeHtml(c.email)}</td>
                <td class="text-end">
                    <span class="badge rounded-pill ${String(c.role).toLowerCase() === "admin" ? "bg-success" : "bg-info text-dark"} px-3 py-1 text-capitalize">${escapeHtml(c.role)}</span>
                </td>
            </tr>`,
          )
          .join("")
      : `<tr><td colspan="4" class="text-center text-white-50 py-4">No users registered yet. Create an Admin account first.</td></tr>`;

  const footerLink = user
    ? `<p class="m-0 text-secondary text-center small">
           Finished adding users?
           <a href="${String(user.role || "").toLowerCase() === "admin" ? "/admin-dashboard" : "/cashier-dashboard"}" class="link-primary text-decoration-none fw-semibold">Back to Dashboard</a>
       </p>`
    : `<p class="m-0 text-secondary text-center small">
           Already have an account?
           <a href="/login" class="link-primary text-decoration-none fw-semibold">Log in</a>
       </p>`;

  const needsAdmin = Number(adminTotal) === 0;
  const defaultAdmin = needsAdmin && !old.role;

  return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta http-equiv="X-UA-Compatible" content="ie=edge" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/registration-9.css" />
        <link href="/assets/css/auth-customize.css" rel="stylesheet" />
        <title>Add User — m-loot POS</title>
        ${FAVICON_TAGS}
        <style>
            body { background: #070b0f !important; height: auto !important; min-height: 100vh; }
            .reg-logo { max-width: 320px !important; width: 100% !important; }
            .reg-table-card {
                background: rgba(20, 26, 33, 0.85);
                border: 1px solid rgba(255, 255, 255, 0.08);
                border-radius: 16px;
                overflow: hidden;
                backdrop-filter: blur(10px);
            }
            .reg-table { color: #ffffff; margin-bottom: 0; }
            .reg-table thead th {
                background: rgba(255, 255, 255, 0.04) !important;
                color: #94a3b8 !important;
                font-size: 0.72rem;
                text-transform: uppercase;
                letter-spacing: 0.06em;
                border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
                padding: 0.8rem 1rem;
            }
            .reg-table tbody td {
                background: transparent !important;
                border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
                padding: 0.85rem 1rem;
                vertical-align: middle;
            }
            .reg-table tbody tr:last-child td { border-bottom: none !important; }
            .reg-table tbody tr:hover td { background: rgba(34, 197, 94, 0.06) !important; }
            .text-oloot-green { color: #28a745; }
            .pagination { margin-top: 15px; }
        </style>
        ${AUTH_LIVE_BG_CSS}
    </head>
    <body>
        ${AUTH_LIVE_BG_HTML}
        <section class="bg-primary py-3 py-md-5 py-xl-8">
            <div class="container">
                <div class="row gy-4 align-items-center">
                    <div class="col-12 col-lg-7">
                        <div class="d-flex justify-content-center text-bg-primary">
                            <div class="col-12 col-xl-11">
                                <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                                    <img class="img-fluid rounded logo-animate reg-logo" src="/assets/img/logo/logo.png?v=2" alt="O-LOOT LOGO" />
                                    ${user ? `<a href="${String(user.role || "").toLowerCase() === "admin" ? "/admin-dashboard" : "/cashier-dashboard"}" class="btn btn-sm btn-outline-light rounded-pill px-3">&larr; Dashboard</a>` : ""}
                                </div>
                                <hr class="border-primary-subtle mb-4" />
                                <div class="d-flex align-items-center justify-content-between mb-3">
                                    <h3 class="h4 mb-0 text-white fw-bold">Registered Users</h3>
                                    <span class="badge rounded-pill" style="background:rgba(34,197,94,0.16);color:#86efac;border:1px solid rgba(34,197,94,0.3);">${cashiers.length} shown</span>
                                </div>
                                <div class="reg-table-card">
                                    <div class="table-responsive">
                                        <table class="table reg-table align-middle">
                                            <thead>
                                                <tr>
                                                    <th scope="col">ID</th>
                                                    <th scope="col">User</th>
                                                    <th scope="col">Email</th>
                                                    <th scope="col" class="text-end">Role</th>
                                                </tr>
                                            </thead>
                                            <tbody>${rows}</tbody>
                                        </table>
                                    </div>
                                </div>
                                <div class="d-flex justify-content-center">
                                    ${renderPagination("/register", page, totalPages)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-12 col-lg-5">
                        <div class="card border-0 rounded-4">
                            <div class="card-body p-3 p-md-4 p-xl-5">
                                <div class="row">
                                    <div class="col-12">
                                        <div class="mb-4">
                                            <h2 class="h3">Add User</h2>
                                            <h3 class="fs-6 fw-normal text-secondary m-0">Enter details to register.</h3>
                                        </div>
                                    </div>
                                </div>
                                ${needsAdmin && !user && cashiers.length > 0 ? `<div class="alert alert-info">No Admin account exists yet. Create an <strong>Admin</strong> account to manage users, products, and sales.</div>` : ""}
                                ${flash.success ? `<div class="alert alert-success">${escapeHtml(flash.success)}</div>` : ""}
                                ${flash.error ? `<div class="alert alert-danger">${escapeHtml(flash.error)}</div>` : ""}
                                <form action="/register" method="POST">
                                    <div class="row gy-3 overflow-hidden">
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input type="text" class="form-control" name="username" id="userName" placeholder="Username" required value="${escapeHtml(old.username || "")}" autocomplete="off" />
                                                <label for="userName" class="form-label">Username</label>
                                                ${errors.username ? `<small class="text-danger">${escapeHtml(errors.username)}</small>` : ""}
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input type="text" class="form-control" name="fullname" id="fullName" placeholder="Fullname" required value="${escapeHtml(old.fullname || "")}" autocomplete="off" />
                                                <label for="fullName" class="form-label">Fullname</label>
                                                ${errors.fullname ? `<small class="text-danger">${escapeHtml(errors.fullname)}</small>` : ""}
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input type="email" class="form-control" name="email" id="email" placeholder="name@example.com" required value="${escapeHtml(old.email || "")}" autocomplete="off" />
                                                <label for="email" class="form-label">Email</label>
                                                ${errors.email ? `<small class="text-danger">${escapeHtml(errors.email)}</small>` : ""}
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input type="password" class="form-control" name="password" id="password" placeholder="Password" required autocomplete="new-password" />
                                                <label for="password" class="form-label">Password</label>
                                                ${errors.password ? `<small class="text-danger">${escapeHtml(errors.password)}</small>` : ""}
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <input type="password" class="form-control" name="password_confirmation" id="password_confirmation" placeholder="Confirm Password" required autocomplete="new-password" />
                                                <label for="password_confirmation" class="form-label">Confirm Password</label>
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="form-floating mb-3">
                                                <select class="form-select" id="role" name="role" required autocomplete="off">
                                                    <option value="" disabled>Select Role</option>
                                                    <option value="cashier"${!defaultAdmin && old.role !== "admin" ? " selected" : ""}>Cashier</option>
                                                    <option value="admin"${defaultAdmin || old.role === "admin" ? " selected" : ""}>Admin</option>
                                                </select>
                                                <label for="role" class="form-label">User Role</label>
                                                ${errors.role ? `<small class="text-danger">${escapeHtml(errors.role)}</small>` : ""}
                                            </div>
                                        </div>
                                        <div class="col-12">
                                            <div class="d-grid">
                                                <button class="btn btn-primary btn-lg" type="submit">Create User</button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                                <div class="row">
                                    <div class="col-12">
                                        <div class="d-flex gap-2 gap-md-4 flex-column flex-md-row justify-content-md-end mt-4">
                                            ${footerLink}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </body>
</html>`;
}

export function renderAdminDashboard(user, stats = {}) {
  const displayName = toTitleCase(user?.fullname || "Admin");
  return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" />
        ${POS_THEME_HEAD}
        <title>Admin Dashboard — m-loot POS</title>
    </head>
    <body>
        ${adminNavbar("/admin-dashboard")}
        <main class="container-xl py-4 py-md-5">
            <section class="ml-hero mb-4">
                <div class="row align-items-center g-4">
                    <div class="col-lg-8">
                        <span class="ml-hero-badge">Admin Control Center</span>
                        <h1 class="display-6 fw-bold mt-3 mb-2">Welcome back, ${escapeHtml(displayName)}!</h1>
                        <p class="mb-0 text-white-50 fs-6">Monitor store revenue, manage inventory, oversee staff accounts, and review sales history.</p>
                    </div>
                    <div class="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end">
                        <a href="/products" class="btn btn-ml-primary">Manage Products</a>
                        <a href="/sales-admin" class="btn btn-ml-ghost">View Sales</a>
                    </div>
                </div>
            </section>

            <section class="row g-3 mb-4">
                <div class="col-6 col-lg-3">
                    <div class="ml-stat-card">
                        <div class="ml-stat-label">Today's Revenue</div>
                        <div class="ml-stat-value text-success">₱${formatMoney(stats.todaySales)}</div>
                        <div class="small text-muted mt-1">${escapeHtml(stats.todayOrders || 0)} transaction(s) today</div>
                    </div>
                </div>
                <div class="col-6 col-lg-3">
                    <div class="ml-stat-card">
                        <div class="ml-stat-label">Total Revenue</div>
                        <div class="ml-stat-value">₱${formatMoney(stats.totalSales)}</div>
                        <div class="small text-muted mt-1">${escapeHtml(stats.totalOrders || 0)} total order(s)</div>
                    </div>
                </div>
                <div class="col-6 col-lg-3">
                    <div class="ml-stat-card">
                        <div class="ml-stat-label">Products</div>
                        <div class="ml-stat-value">${escapeHtml(stats.products || 0)}</div>
                        <div class="small text-muted mt-1">${escapeHtml(stats.inStockProducts || 0)} in stock</div>
                    </div>
                </div>
                <div class="col-6 col-lg-3">
                    <div class="ml-stat-card">
                        <div class="ml-stat-label">Customers & Staff</div>
                        <div class="ml-stat-value">${escapeHtml(stats.customers || 0)}</div>
                        <div class="small text-muted mt-1">${escapeHtml(stats.cashiers || 0)} cashier account(s)</div>
                    </div>
                </div>
            </section>

            <section class="row g-3">
                <div class="col-md-6 col-lg-3">
                    <a href="/products" class="ml-action-card">
                        <div class="ml-action-icon">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                        </div>
                        <div>
                            <div class="fw-bold mb-1">Products</div>
                            <div class="small text-muted">Add inventory, update SKUs, pricing, and stock levels.</div>
                        </div>
                    </a>
                </div>
                <div class="col-md-6 col-lg-3">
                    <a href="/customers-admin" class="ml-action-card">
                        <div class="ml-action-icon">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        </div>
                        <div>
                            <div class="fw-bold mb-1">Customers</div>
                            <div class="small text-muted">Maintain customer records and contact information.</div>
                        </div>
                    </a>
                </div>
                <div class="col-md-6 col-lg-3">
                    <a href="/register" class="ml-action-card">
                        <div class="ml-action-icon">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
                        </div>
                        <div>
                            <div class="fw-bold mb-1">Staff Accounts</div>
                            <div class="small text-muted">Create and review Admin and Cashier accounts.</div>
                        </div>
                    </a>
                </div>
                <div class="col-md-6 col-lg-3">
                    <a href="/sales-admin" class="ml-action-card">
                        <div class="ml-action-icon">
                            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                        </div>
                        <div>
                            <div class="fw-bold mb-1">Sales History</div>
                            <div class="small text-muted">Inspect transactions and print customer receipts.</div>
                        </div>
                    </a>
                </div>
            </section>
        </main>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    </body>
</html>`;
}

export function renderCashierDashboard(user, stats = {}) {
  const displayName = toTitleCase(user?.fullname || "Cashier");
  return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" />
        ${POS_THEME_HEAD}
        <title>Cashier Dashboard — m-loot POS</title>
    </head>
    <body>
        ${cashierNavbar("/cashier-dashboard")}
        <main class="container-xl py-4 py-md-5">
            <section class="ml-hero mb-4">
                <div class="row align-items-center g-4">
                    <div class="col-lg-8">
                        <span class="ml-hero-badge">
                            <span style="width:7px;height:7px;border-radius:50%;background:#22c55e;display:inline-block;"></span>
                            Cashier Workspace
                        </span>
                        <h1 class="display-6 fw-bold mt-3 mb-2">Welcome, ${escapeHtml(displayName)}!</h1>
                        <p class="mb-0 text-white-50 fs-6">Process sales quickly, manage customer records, and review receipts from one clean workspace.</p>
                    </div>
                    <div class="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end">
                        <a href="/start-new-sale" class="btn btn-ml-primary d-inline-flex align-items-center gap-2 px-4 py-2">
                            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                            Start New Sale
                        </a>
                        <a href="/sales-cashier" class="btn btn-ml-ghost px-3 py-2">Sales History</a>
                    </div>
                </div>
            </section>

            <section class="row g-3 mb-4">
                <div class="col-6 col-lg-3">
                    <div class="ml-stat-card">
                        <div class="d-flex align-items-center justify-content-between">
                            <span class="ml-stat-label">Today's Sales</span>
                            <span class="ml-icon-dot">
                                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                            </span>
                        </div>
                        <div class="ml-stat-value text-success">₱${formatMoney(stats.todaySales)}</div>
                        <div class="small text-muted mt-1">${escapeHtml(stats.todayOrders || 0)} order(s) today</div>
                    </div>
                </div>
                <div class="col-6 col-lg-3">
                    <div class="ml-stat-card">
                        <div class="d-flex align-items-center justify-content-between">
                            <span class="ml-stat-label">Total Transactions</span>
                            <span class="ml-icon-dot slate">
                                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                            </span>
                        </div>
                        <div class="ml-stat-value">${escapeHtml(stats.totalOrders || 0)}</div>
                        <div class="small text-muted mt-1">₱${formatMoney(stats.totalSales)} cumulative</div>
                    </div>
                </div>
                <div class="col-6 col-lg-3">
                    <div class="ml-stat-card">
                        <div class="d-flex align-items-center justify-content-between">
                            <span class="ml-stat-label">Customers</span>
                            <span class="ml-icon-dot slate">
                                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                            </span>
                        </div>
                        <div class="ml-stat-value">${escapeHtml(stats.customers || 0)}</div>
                        <div class="small text-muted mt-1">Registered profiles</div>
                    </div>
                </div>
                <div class="col-6 col-lg-3">
                    <div class="ml-stat-card">
                        <div class="d-flex align-items-center justify-content-between">
                            <span class="ml-stat-label">Products Ready</span>
                            <span class="ml-icon-dot">
                                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                            </span>
                        </div>
                        <div class="ml-stat-value">${escapeHtml(stats.inStockProducts || 0)}</div>
                        <div class="small text-muted mt-1">of ${escapeHtml(stats.products || 0)} total item(s)</div>
                    </div>
                </div>
            </section>

            <section class="row g-3">
                <div class="col-md-4">
                    <a href="/start-new-sale" class="ml-action-card">
                        <div class="ml-action-icon">
                            <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                        </div>
                        <div>
                            <div class="fw-bold mb-1">Start a New Sale</div>
                            <div class="small text-muted">Ring up products, apply discounts, calculate change, and print receipts.</div>
                        </div>
                    </a>
                </div>
                <div class="col-md-4">
                    <a href="/customers-cashier" class="ml-action-card">
                        <div class="ml-action-icon">
                            <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        </div>
                        <div>
                            <div class="fw-bold mb-1">Manage Customers</div>
                            <div class="small text-muted">Add new customers or update contact details for faster checkout.</div>
                        </div>
                    </a>
                </div>
                <div class="col-md-4">
                    <a href="/sales-cashier" class="ml-action-card">
                        <div class="ml-action-icon">
                            <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                        </div>
                        <div>
                            <div class="fw-bold mb-1">Sales History</div>
                            <div class="small text-muted">Review completed transactions and reprint any past sale receipt.</div>
                        </div>
                    </a>
                </div>
            </section>
        </main>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    </body>
</html>`;
}

export function renderCustomersPage({ role, customers, page, total, totalPages, flash = {} }) {
  const isAdmin = role === "admin";
  const basePath = isAdmin ? "/customers-admin" : "/customers-cashier";
  const errors = flash.errors || {};
  const old = flash.old || {};
  const hasErrors = Object.keys(errors).length > 0;
  const firstItem = total === 0 ? 0 : (page - 1) * 10 + 1;
  const lastItem = Math.min(page * 10, total);

  const rowsHtml =
    customers.length > 0
      ? customers
          .map(
            (c) => `<tr>
                <td>
                    <div class="d-flex align-items-center gap-2">
                        <span class="ml-avatar">${escapeHtml(getInitials(c.name))}</span>
                        <span class="fw-semibold">${escapeHtml(c.name)}</span>
                    </div>
                </td>
                <td class="text-muted">${escapeHtml(c.email)}</td>
                <td>${escapeHtml(c.address)}</td>
                <td><span class="ml-id-pill">${escapeHtml(c.phone)}</span></td>
                <td class="text-end">
                    <div class="d-inline-flex gap-2">
                        <a href="#editCustomerModal${c.id}" class="btn-ml-edit" data-bs-toggle="modal" data-bs-target="#editCustomerModal${c.id}">Edit</a>
                        <a href="#deleteCustomerModal${c.id}" class="btn-ml-delete" data-bs-toggle="modal" data-bs-target="#deleteCustomerModal${c.id}">Delete</a>
                    </div>
                </td>
            </tr>`,
          )
          .join("")
      : `<tr><td colspan="5" class="p-0">
            <div class="ml-empty">
                <div class="ml-empty-icon">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
                </div>
                <div class="fw-semibold text-dark mb-1">No customers yet</div>
                <div class="small mb-3">Add your first customer profile to attach transactions to them.</div>
                <button type="button" class="btn btn-ml-primary btn-sm" data-bs-toggle="modal" data-bs-target="#addCustomerModal">+ Add New Customer</button>
            </div>
        </td></tr>`;

  const modalsHtml = customers
    .map(
      (c) => `
        <div id="editCustomerModal${c.id}" class="modal fade" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <form action="${basePath}/edit/${c.id}" method="POST">
                        <input type="hidden" name="_method" value="PUT" />
                        <div class="modal-header">
                            <h5 class="modal-title fw-bold">Edit Customer</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">Full Name</label>
                                <input type="text" name="name" class="form-control" value="${escapeHtml(c.name)}" required />
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">Email</label>
                                <input type="email" name="email" class="form-control" value="${escapeHtml(c.email)}" required />
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">Address</label>
                                <textarea name="address" class="form-control" rows="2" required>${escapeHtml(c.address)}</textarea>
                            </div>
                            <div class="mb-0">
                                <label class="form-label fw-semibold small">Phone Number</label>
                                <input type="text" name="phone" class="form-control" value="${escapeHtml(c.phone)}" required />
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-light border rounded-3" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-ml-primary">Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        <div id="deleteCustomerModal${c.id}" class="modal fade" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <form action="${basePath}/delete/${c.id}" method="POST">
                        <input type="hidden" name="_method" value="DELETE" />
                        <div class="modal-header">
                            <h5 class="modal-title fw-bold">Delete Customer</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <p class="mb-1">Are you sure you want to delete <strong>${escapeHtml(c.name)}</strong>?</p>
                            <p class="text-danger small mb-0">This action cannot be undone.</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-light border rounded-3" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-danger rounded-3 px-4">Delete</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Customers — m-loot POS</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" />
        ${POS_THEME_HEAD}
    </head>
    <body>
        ${isAdmin ? adminNavbar(basePath) : cashierNavbar(basePath)}
        ${renderAlert(flash)}
        <main class="container-xl py-4">
            <div class="ml-page-header">
                <div>
                    <div class="d-flex align-items-center gap-2">
                        <h2 class="h3 fw-bold mb-0">Customers</h2>
                        <span class="ml-count-badge">${total} total</span>
                    </div>
                    <p class="text-muted small mb-0 mt-1">Manage customer profiles and contact information.</p>
                </div>
                <button type="button" class="btn btn-ml-primary d-inline-flex align-items-center gap-2" data-bs-toggle="modal" data-bs-target="#addCustomerModal">
                    <svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Add New Customer
                </button>
            </div>

            <div class="ml-card">
                <div class="table-responsive">
                    <table class="table ml-table align-middle">
                        <thead>
                            <tr>
                                <th>Customer Name</th>
                                <th>Email</th>
                                <th>Address</th>
                                <th>Phone Number</th>
                                <th class="text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 border-top bg-white">
                    <div class="small text-muted">
                        Showing <strong>${firstItem}</strong> to <strong>${lastItem}</strong> of <strong>${total}</strong> entries
                    </div>
                    ${renderPagination(basePath, page, totalPages)}
                </div>
            </div>
        </main>
        ${modalsHtml}
        <div id="addCustomerModal" class="modal fade" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <form action="${basePath}/add" method="POST">
                        <div class="modal-header">
                            <h5 class="modal-title fw-bold">Add New Customer</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">Full Name</label>
                                <input type="text" name="name" class="form-control${errors.name ? " is-invalid" : ""}" placeholder="e.g. Juan Dela Cruz" value="${escapeHtml(old.name || "")}" required />
                                ${errors.name ? `<small class="text-danger">${escapeHtml(errors.name)}</small>` : ""}
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">Email</label>
                                <input type="email" name="email" class="form-control${errors.email ? " is-invalid" : ""}" placeholder="name@example.com" value="${escapeHtml(old.email || "")}" required />
                                ${errors.email ? `<small class="text-danger">${escapeHtml(errors.email)}</small>` : ""}
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">Address</label>
                                <textarea name="address" rows="2" placeholder="Street, City" required class="form-control${errors.address ? " is-invalid" : ""}">${escapeHtml(old.address || "")}</textarea>
                                ${errors.address ? `<small class="text-danger">${escapeHtml(errors.address)}</small>` : ""}
                            </div>
                            <div class="mb-0">
                                <label class="form-label fw-semibold small">Phone Number</label>
                                <input type="text" name="phone" class="form-control${errors.phone ? " is-invalid" : ""}" placeholder="Digits only (e.g. 09171234567)" value="${escapeHtml(old.phone || "")}" required />
                                ${errors.phone ? `<small class="text-danger">${escapeHtml(errors.phone)}</small>` : ""}
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-light border rounded-3" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-ml-primary">Add Customer</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
        ${hasErrors ? `<script>document.addEventListener('DOMContentLoaded', function(){ new bootstrap.Modal(document.getElementById('addCustomerModal')).show(); });</script>` : ""}
    </body>
</html>`;
}

export function renderProductsPage({ products, page, total, totalPages, flash = {} }) {
  const errors = flash.errors || {};
  const old = flash.old || {};
  const hasErrors = Object.keys(errors).length > 0;
  const firstItem = total === 0 ? 0 : (page - 1) * 10 + 1;
  const lastItem = Math.min(page * 10, total);

  const rowsHtml =
    products.length > 0
      ? products
          .map((p) => {
            const qty = Number(p.quantity || 0);
            const stockBadge =
              qty === 0
                ? `<span class="badge rounded-pill text-bg-danger">Out of stock</span>`
                : qty <= 5
                  ? `<span class="badge rounded-pill text-bg-warning">${qty} low</span>`
                  : `<span class="badge rounded-pill" style="background:#ecfdf5;color:#15803d;border:1px solid #bbf7d0;">${qty} in stock</span>`;
            return `<tr>
                <td class="fw-semibold">${escapeHtml(p.name)}</td>
                <td><span class="ml-id-pill">${escapeHtml(p.sku)}</span></td>
                <td class="fw-semibold text-success">₱${formatMoney(p.price)}</td>
                <td>${stockBadge}</td>
                <td class="text-end">
                    <div class="d-inline-flex gap-2">
                        <a href="#editProductModal${p.id}" class="btn-ml-edit" data-bs-toggle="modal" data-bs-target="#editProductModal${p.id}">Edit</a>
                        <a href="#deleteProductModal${p.id}" class="btn-ml-delete" data-bs-toggle="modal" data-bs-target="#deleteProductModal${p.id}">Delete</a>
                    </div>
                </td>
            </tr>`;
          })
          .join("")
      : `<tr><td colspan="5" class="p-0">
            <div class="ml-empty">
                <div class="ml-empty-icon">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                </div>
                <div class="fw-semibold text-dark mb-1">No products found</div>
                <div class="small mb-3">Add products to make them available on the Cashier POS screen.</div>
                <button type="button" class="btn btn-ml-primary btn-sm" data-bs-toggle="modal" data-bs-target="#addProductModal">+ Add New Product</button>
            </div>
        </td></tr>`;

  const modalsHtml = products
    .map(
      (p) => `
        <div id="editProductModal${p.id}" class="modal fade" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <form action="/products/update/${p.id}" method="POST">
                        <input type="hidden" name="_method" value="PUT" />
                        <div class="modal-header">
                            <h5 class="modal-title fw-bold">Edit Product</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">Product Name</label>
                                <input type="text" name="name" class="form-control" value="${escapeHtml(p.name)}" required />
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">SKU</label>
                                <input type="text" name="sku" class="form-control" value="${escapeHtml(p.sku)}" required />
                            </div>
                            <div class="row g-3">
                                <div class="col-6">
                                    <label class="form-label fw-semibold small">Price (₱)</label>
                                    <input type="number" step="0.01" min="0" name="price" class="form-control" value="${escapeHtml(p.price)}" required />
                                </div>
                                <div class="col-6">
                                    <label class="form-label fw-semibold small">Quantity</label>
                                    <input type="number" min="0" name="quantity" class="form-control" value="${escapeHtml(p.quantity)}" required />
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-light border rounded-3" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-ml-primary">Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        <div id="deleteProductModal${p.id}" class="modal fade" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <form action="/products/delete/${p.id}" method="POST">
                        <input type="hidden" name="_method" value="DELETE" />
                        <div class="modal-header">
                            <h5 class="modal-title fw-bold">Delete Product</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <p class="mb-1">Are you sure you want to delete <strong>${escapeHtml(p.name)}</strong>?</p>
                            <p class="text-danger small mb-0">This action cannot be undone.</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-light border rounded-3" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-danger rounded-3 px-4">Delete</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Products — m-loot POS</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" />
        ${POS_THEME_HEAD}
    </head>
    <body>
        ${adminNavbar("/products")}
        ${renderAlert(flash)}
        <main class="container-xl py-4">
            <div class="ml-page-header">
                <div>
                    <div class="d-flex align-items-center gap-2">
                        <h2 class="h3 fw-bold mb-0">Products</h2>
                        <span class="ml-count-badge">${total} items</span>
                    </div>
                    <p class="text-muted small mb-0 mt-1">Manage store catalog, pricing, and stock levels.</p>
                </div>
                <button type="button" class="btn btn-ml-primary d-inline-flex align-items-center gap-2" data-bs-toggle="modal" data-bs-target="#addProductModal">
                    <svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Add New Product
                </button>
            </div>

            <div class="ml-card">
                <div class="table-responsive">
                    <table class="table ml-table align-middle">
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>SKU</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th class="text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 border-top bg-white">
                    <div class="small text-muted">
                        Showing <strong>${firstItem}</strong> to <strong>${lastItem}</strong> of <strong>${total}</strong> entries
                    </div>
                    ${renderPagination("/products", page, totalPages)}
                </div>
            </div>
        </main>
        ${modalsHtml}
        <div id="addProductModal" class="modal fade" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <form action="/products/add" method="POST">
                        <div class="modal-header">
                            <h5 class="modal-title fw-bold">Add New Product</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">Product Name</label>
                                <input type="text" name="name" class="form-control${errors.name ? " is-invalid" : ""}" value="${escapeHtml(old.name || "")}" required />
                                ${errors.name ? `<small class="text-danger">${escapeHtml(errors.name)}</small>` : ""}
                            </div>
                            <div class="mb-3">
                                <label class="form-label fw-semibold small">SKU</label>
                                <input type="text" name="sku" class="form-control${errors.sku ? " is-invalid" : ""}" value="${escapeHtml(old.sku || "")}" required />
                                ${errors.sku ? `<small class="text-danger">${escapeHtml(errors.sku)}</small>` : ""}
                            </div>
                            <div class="row g-3">
                                <div class="col-6">
                                    <label class="form-label fw-semibold small">Price (₱)</label>
                                    <input type="number" step="0.01" min="0" name="price" class="form-control${errors.price ? " is-invalid" : ""}" value="${escapeHtml(old.price || "")}" required />
                                    ${errors.price ? `<small class="text-danger">${escapeHtml(errors.price)}</small>` : ""}
                                </div>
                                <div class="col-6">
                                    <label class="form-label fw-semibold small">Quantity</label>
                                    <input type="number" min="0" name="quantity" class="form-control${errors.quantity ? " is-invalid" : ""}" value="${escapeHtml(old.quantity || "")}" required />
                                    ${errors.quantity ? `<small class="text-danger">${escapeHtml(errors.quantity)}</small>` : ""}
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-light border rounded-3" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-ml-primary">Add Product</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
        ${hasErrors ? `<script>document.addEventListener('DOMContentLoaded', function(){ new bootstrap.Modal(document.getElementById('addProductModal')).show(); });</script>` : ""}
    </body>
</html>`;
}

export function renderStartNewSale({ customers, products, user, flash = {} }) {
  const customerOptions = customers
    .map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`)
    .join("");

  const productOptions = products
    .map(
      (p) =>
        `<option value="${escapeHtml(p.name)}" data-price="${p.price}" data-id="${p.id}" data-stock="${p.quantity}">Stock: ${p.quantity} | ₱${formatMoney(p.price)}</option>`,
    )
    .join("");

  const inStockProducts = products.filter((p) => Number(p.quantity) > 0);
  const quickPickHtml =
    inStockProducts.length > 0
      ? `<div class="mb-3">
            <div class="small text-muted fw-semibold mb-2">Quick Add</div>
            <div class="d-flex flex-wrap gap-2">
                ${inStockProducts
                  .slice(0, 10)
                  .map(
                    (p) =>
                      `<button type="button" class="ml-chip quick-add-chip" data-name="${escapeHtml(p.name)}"><span>${escapeHtml(p.name)}</span><span class="ml-chip-price">₱${formatMoney(p.price)}</span></button>`,
                  )
                  .join("")}
            </div>
        </div>`
      : `<div class="alert alert-light border small text-muted mb-3 py-2 px-3 rounded-3">No products in stock yet. Ask an Admin to add products in the Products page.</div>`;

  const printSaleJson = flash.print_sale
    ? JSON.stringify(flash.print_sale).replace(/</g, "\\u003c")
    : null;

  const printScript = printSaleJson
    ? `<script>
        document.addEventListener('DOMContentLoaded', function () {
            const sale = ${printSaleJson};
            const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
            const sub = parseFloat(sale.subtotal || 0);
            const disc = parseFloat(sale.discount_amount || 0);
            const discPct = sub > 0 ? Math.round((disc / sub) * 100) : 0;
            $('#rec-sale-id').text(String(sale.id).padStart(6, '0'));
            $('#rec-subtotal').text('₱' + sub.toFixed(2));
            $('#rec-discount-label').text('Discount (' + discPct + '%):');
            $('#rec-discount-val').text('₱' + disc.toFixed(2));
            $('#rec-vat-val').text('₱' + parseFloat(sale.tax_amount || 0).toFixed(2));
            $('#rec-total-final').text('₱' + parseFloat(sale.grand_total || 0).toFixed(2));
            $('#rec-payment-final').text('₱' + parseFloat(sale.amount_received || 0).toFixed(2));
            $('#rec-change-final').text('₱' + parseFloat(sale.change_given || 0).toFixed(2));
            let html = '';
            (sale.items || []).forEach((item) => {
                const name = esc(item.product ? item.product.name : 'Product');
                const unitPrice = parseFloat(item.unit_price_at_sale || 0);
                const lineTotal = item.quantity * unitPrice;
                html += '<div class="d-flex justify-content-between small"><span>' + name + ' x' + item.quantity + ' (@₱' + unitPrice.toFixed(2) + ')</span><span>₱' + lineTotal.toFixed(2) + '</span></div>';
            });
            $('#receiptItemsList').html(html);
            var myModal = new bootstrap.Modal(document.getElementById('receiptModal'));
            myModal.show();
        });
    </script>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <title>New Sale — m-loot POS</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/css/receipt-print.css" rel="stylesheet" />
        <link href="/assets/css/modal.css" rel="stylesheet" />
        ${POS_THEME_HEAD}
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
        <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
        <script src="/assets/js/cart-update.js"></script>
        <style>
            @media (min-width: 992px) {
                .checkout-sticky { position: sticky; top: 84px; }
            }
            .receipt-item { display: flex; justify-content: space-between; }
            .ml-cart-body { min-height: 360px; display: flex; flex-direction: column; }
        </style>
    </head>
    <body>
        ${cashierNavbar("/start-new-sale")}
        ${renderAlert(flash)}
        <main class="container-xl py-4">
            <div class="ml-page-header">
                <div>
                    <h2 class="h3 fw-bold mb-0">New Sale Transaction</h2>
                    <p class="text-muted small mb-0 mt-1">Select a customer, add items to the cart, and process payment.</p>
                </div>
                <a href="/sales-cashier" class="btn btn-light border rounded-3 fw-semibold small px-3">View Sales History</a>
            </div>

            <div class="row g-4">
                <div class="col-lg-4">
                    <div class="ml-card mb-4">
                        <div class="ml-card-header">
                            <h3 class="ml-card-title">
                                <span class="ml-icon-dot slate">
                                    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                </span>
                                Sale Information
                            </h3>
                        </div>
                        <div class="p-3 p-md-4">
                            <div class="mb-3">
                                <label class="form-label fw-semibold small text-muted">Customer</label>
                                <select class="form-select" id="mainCustomerId">
                                    <option value="0">Walk-in Customer</option>
                                    ${customerOptions}
                                </select>
                            </div>
                            <div class="row g-2">
                                <div class="col-6">
                                    <label class="form-label fw-semibold small text-muted">Cashier</label>
                                    <input type="text" class="form-control bg-light" value="${escapeHtml(user?.username || "Cashier")}" readonly />
                                </div>
                                <div class="col-6">
                                    <label class="form-label fw-semibold small text-muted">Date</label>
                                    <input type="text" class="form-control bg-light" value="${formatDateYmd()}" readonly />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="ml-card checkout-sticky">
                        <div class="ml-card-header">
                            <h3 class="ml-card-title">
                                <span class="ml-icon-dot">
                                    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
                                </span>
                                Payment Summary
                            </h3>
                        </div>
                        <div class="p-3 p-md-4">
                            <div class="d-flex justify-content-between align-items-center mb-2 small">
                                <span class="text-muted">Subtotal</span>
                                <strong id="summarySubtotal">₱0.00</strong>
                            </div>
                            <div class="d-flex justify-content-between align-items-center mb-3 small">
                                <span class="text-muted">VAT (12% incl.)</span>
                                <span class="text-muted" id="summaryVat">₱0.00</span>
                            </div>
                            <div class="ml-total-box d-flex justify-content-between align-items-center mb-3">
                                <span class="fw-bold text-dark">Grand Total</span>
                                <strong class="h4 mb-0 fw-bold text-success" id="summaryTotal">₱0.00</strong>
                            </div>

                            <div class="row g-2 mb-3">
                                <div class="col-5">
                                    <label class="form-label fw-semibold small text-muted">Discount (%)</label>
                                    <input type="number" id="discountPercent" class="form-control text-center fw-semibold" value="0" min="0" max="100" />
                                </div>
                                <div class="col-7">
                                    <label class="form-label fw-semibold small text-muted">Amount Tendered</label>
                                    <input type="number" step="0.01" min="0" id="paymentAmount" class="form-control text-end fw-bold" placeholder="0.00" />
                                </div>
                            </div>

                            <div class="ml-change-box d-flex justify-content-between align-items-center mb-3">
                                <span class="small fw-semibold text-muted">Change Due</span>
                                <strong class="fs-6 text-dark" id="paymentChange">₱0.00</strong>
                            </div>

                            <form id="checkoutForm" action="/checkout" method="POST">
                                <button type="button" id="btnCheckout" class="btn btn-ml-primary btn-lg w-100 py-2.5">Complete Transaction</button>
                                <input type="hidden" name="customer_id" id="formCustomerId" />
                                <input type="hidden" name="subtotal" id="formSubtotal" />
                                <input type="hidden" name="tax_amount" id="formTaxAmount" />
                                <input type="hidden" name="discount_amount" id="formDiscount" />
                                <input type="hidden" name="grand_total" id="formGrandTotal" />
                                <input type="hidden" name="total_amount" id="formTotalAmount" />
                                <input type="hidden" name="amount_received" id="formAmountReceived" />
                                <input type="hidden" name="change_given" id="formChangeGiven" />
                                <input type="hidden" name="items_json" id="formItemsJson" />
                            </form>
                        </div>
                    </div>
                </div>

                <div class="col-lg-8">
                    <div class="ml-card h-100">
                        <div class="ml-card-header">
                            <h3 class="ml-card-title">
                                <span class="ml-icon-dot">
                                    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                                </span>
                                Active Cart
                            </h3>
                            <span class="ml-count-badge" id="cartCountBadge">0 items</span>
                        </div>
                        <div class="p-3 p-md-4 ml-cart-body">
                            <div class="row g-2 mb-3">
                                <div class="col-md-7">
                                    <input type="text" id="searchProduct" class="form-control" placeholder="Search product by name..." list="productOptions" autocomplete="off" />
                                    <datalist id="productOptions">${productOptions}</datalist>
                                </div>
                                <div class="col-4 col-md-2">
                                    <input type="number" id="qtyInput" class="form-control text-center" min="1" value="1" aria-label="Quantity" />
                                </div>
                                <div class="col-8 col-md-3">
                                    <button type="button" id="btnAddProduct" class="btn btn-ml-primary w-100">Add to Cart</button>
                                </div>
                            </div>

                            ${quickPickHtml}

                            <div class="table-responsive flex-grow-1">
                                <table class="table ml-table align-middle" id="cartTable">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th width="110">Qty</th>
                                            <th>Total</th>
                                            <th width="50"></th>
                                        </tr>
                                    </thead>
                                    <tbody></tbody>
                                </table>
                                <div id="cartEmptyState" class="ml-empty">
                                    <div class="ml-empty-icon">
                                        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                                    </div>
                                    <div class="fw-semibold text-dark mb-1">Your cart is empty</div>
                                    <div class="small">Search for a product above or click a Quick Add item to start ringing up a sale.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <div class="modal fade" id="receiptModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header no-print">
                        <h6 class="modal-title fw-bold mb-0">Sale Receipt</h6>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body" id="receiptContent" style="font-family: monospace; line-height: 1.4">
                        <div class="text-center">
                            <h5 class="fw-bold mb-0">[m-loot POS]</h5>
                            <small>123 Business St. Cebu City</small><br />
                            <small>Tel: (032) 123-4567</small>
                        </div>
                        <hr />
                        <div class="small">
                            Date: ${formatDateTimeYmdHi()}<br />
                            Sales ID: <span id="rec-sale-id">000000</span><br />
                            Cashier: ${escapeHtml(user?.username || "Cashier")}
                        </div>
                        <hr />
                        <div class="small">
                            <div class="d-flex justify-content-between fw-bold">
                                <span>ITEM</span>
                                <span>TOTAL</span>
                            </div>
                            <hr />
                            <div id="receiptItemsList"></div>
                        </div>
                        <hr />
                        <div class="receipt-item"><span>SUBTOTAL:</span><span id="rec-subtotal">₱0.00</span></div>
                        <div class="receipt-item"><span id="rec-discount-label">Discount (0%):</span><span id="rec-discount-val">₱0.00</span></div>
                        <div class="receipt-item"><span>VAT (12%):</span><span id="rec-vat-val">₱0.00</span></div>
                        <hr />
                        <div class="receipt-item fw-bold"><span>GRAND TOTAL:</span><span id="rec-total-final">₱0.00</span></div>
                        <hr />
                        <div class="small">
                            <div class="receipt-item"><span>Amount Received:</span><span id="rec-payment-final">₱0.00</span></div>
                            <div class="receipt-item"><span>Change:</span><span id="rec-change-final">₱0.00</span></div>
                        </div>
                        <hr />
                        <div class="text-center small mt-3">
                            THANK YOU FOR YOUR PURCHASE!<br />
                            Please come again soon.<br />
                            <strong>No Return, No Exchange Policy</strong>
                        </div>
                    </div>
                    <div class="modal-footer no-print">
                        <button type="button" class="btn btn-light border rounded-3" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-ml-primary" onclick="window.print()">Print Receipt</button>
                    </div>
                </div>
            </div>
        </div>
        <script>
            document.addEventListener('DOMContentLoaded', function () {
                const tbody = document.querySelector('#cartTable tbody');
                const emptyState = document.getElementById('cartEmptyState');
                const badge = document.getElementById('cartCountBadge');
                function syncCartUi() {
                    const rows = tbody ? tbody.querySelectorAll('tr').length : 0;
                    if (emptyState) emptyState.style.display = rows === 0 ? 'block' : 'none';
                    if (badge) badge.textContent = rows + (rows === 1 ? ' item' : ' items');
                }
                if (tbody) {
                    new MutationObserver(syncCartUi).observe(tbody, { childList: true });
                    syncCartUi();
                }
                document.querySelectorAll('.quick-add-chip').forEach(function (chip) {
                    chip.addEventListener('click', function () {
                        document.getElementById('searchProduct').value = chip.getAttribute('data-name') || '';
                        document.getElementById('qtyInput').value = 1;
                        document.getElementById('btnAddProduct').click();
                    });
                });
                ['searchProduct', 'qtyInput'].forEach(function (id) {
                    const el = document.getElementById(id);
                    if (el) el.addEventListener('keydown', function (e) {
                        if (e.key === 'Enter') { e.preventDefault(); document.getElementById('btnAddProduct').click(); }
                    });
                });
            });
        </script>
        ${printScript}
    </body>
</html>`;
}

export function renderSalesPage({ role, sales, page, total, totalPages }) {
  const isAdmin = role === "admin";
  const basePath = isAdmin ? "/sales-admin" : "/sales-cashier";
  const firstItem = total === 0 ? 0 : (page - 1) * 10 + 1;
  const lastItem = Math.min(page * 10, total);

  const rowsHtml =
    sales.length > 0
      ? sales
          .map(
            (s) => `<tr>
                <td><span class="ml-id-pill">#${padId(s.id, 5)}</span></td>
                <td class="text-muted">${escapeHtml(formatDateYmd(s.created_at))}</td>
                <td class="fw-semibold">${escapeHtml(s.customer_name || "Walk-in Customer")}</td>
                <td class="fw-bold text-success">₱${formatMoney(s.grand_total)}</td>
                <td class="text-end">
                    <button type="button" class="btn btn-sm btn-ml-soft px-3" onclick="viewReceipt(${s.id})">View Receipt</button>
                </td>
            </tr>`,
          )
          .join("")
      : `<tr><td colspan="5" class="p-0">
            <div class="ml-empty">
                <div class="ml-empty-icon">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <div class="fw-semibold text-dark mb-1">No sales transactions yet</div>
                <div class="small mb-3">Completed checkouts will appear here with printable receipts.</div>
                ${!isAdmin ? `<a href="/start-new-sale" class="btn btn-ml-primary btn-sm">+ Start a New Sale</a>` : ""}
            </div>
        </td></tr>`;

  return `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <title>Sales History — m-loot POS</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" />
        ${POS_THEME_HEAD}
        <style>
            @media print {
                body * { visibility: hidden; }
                #receiptContent, #receiptContent * { visibility: visible; }
                #receiptContent { position: absolute; left: 0; top: 0; width: 100%; }
                .no-print { display: none !important; }
            }
        </style>
    </head>
    <body>
        ${isAdmin ? adminNavbar(basePath) : cashierNavbar(basePath)}
        <main class="container-xl py-4">
            <div class="ml-page-header">
                <div>
                    <div class="d-flex align-items-center gap-2">
                        <h2 class="h3 fw-bold mb-0">Sales History</h2>
                        <span class="ml-count-badge">${total} transactions</span>
                    </div>
                    <p class="text-muted small mb-0 mt-1">View completed transactions and reprint official receipts.</p>
                </div>
                ${!isAdmin ? `<a href="/start-new-sale" class="btn btn-ml-primary d-inline-flex align-items-center gap-2">+ Start New Sale</a>` : ""}
            </div>

            <div class="ml-card">
                <div class="table-responsive">
                    <table class="table ml-table align-middle">
                        <thead>
                            <tr>
                                <th>Sale ID</th>
                                <th>Date</th>
                                <th>Customer</th>
                                <th>Grand Total</th>
                                <th class="text-end">Action</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 border-top bg-white">
                    <div class="small text-muted">
                        Showing <strong>${firstItem}</strong> to <strong>${lastItem}</strong> of <strong>${total}</strong> transactions
                    </div>
                    <div>${renderPagination(basePath, page, totalPages)}</div>
                </div>
            </div>
        </main>

        <div class="modal fade" id="receiptModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title fw-bold">Sale Receipt</h5>
                        <button type="button" class="btn-close no-print" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body" id="receiptContent">
                        <div class="text-center py-5">
                            <div class="spinner-border text-success" role="status"></div>
                            <p class="text-muted small mt-2 mb-0">Loading receipt...</p>
                        </div>
                    </div>
                    <div class="modal-footer no-print">
                        <button type="button" class="btn btn-light border rounded-3" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-ml-primary" onclick="window.print()">Print Receipt</button>
                    </div>
                </div>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
        <script>
            function viewReceipt(saleId) {
                const modal = new bootstrap.Modal(document.getElementById('receiptModal'));
                modal.show();
                fetch('${basePath}/' + saleId + '?ajax=1')
                    .then((response) => {
                        if (!response.ok) throw new Error('HTTP ' + response.status);
                        return response.text();
                    })
                    .then((html) => {
                        document.getElementById('receiptContent').innerHTML = html;
                    })
                    .catch(() => {
                        document.getElementById('receiptContent').innerHTML = '<p class="text-danger mb-0">Error loading receipt.</p>';
                    });
            }
        </script>
    </body>
</html>`;
}

export function renderReceiptContent({ sale, items }) {
  const itemRows = items
    .map(
      (item) => `<tr>
            <td class="fw-semibold">${escapeHtml(item.product_name || "Product")}</td>
            <td>₱${formatMoney(item.unit_price_at_sale)}</td>
            <td>${escapeHtml(item.quantity)}</td>
            <td class="fw-semibold text-end">₱${formatMoney(item.line_total)}</td>
        </tr>`,
    )
    .join("");

  const discountRow =
    Number(sale.discount_amount || 0) > 0
      ? `<div class="d-flex justify-content-between py-1 small"><span>Discount</span><strong class="text-danger">-₱${formatMoney(sale.discount_amount)}</strong></div>`
      : "";

  return `<div class="container-fluid px-0">
            <div class="row g-3 mb-3 p-3 rounded-3 border bg-light mx-0">
                <div class="col-6 col-md-3"><div class="small text-muted">Sales #</div><div class="fw-bold">#${padId(sale.id, 6)}</div></div>
                <div class="col-6 col-md-3"><div class="small text-muted">Date</div><div class="fw-semibold">${escapeHtml(formatDateYmd(sale.created_at))}</div></div>
                <div class="col-6 col-md-3"><div class="small text-muted">Cashier</div><div class="fw-semibold">${escapeHtml(sale.cashier_username || "N/A")}</div></div>
                <div class="col-6 col-md-3"><div class="small text-muted">Customer</div><div class="fw-semibold">${escapeHtml(sale.customer_name || "Walk-in")}</div></div>
            </div>
            <div class="border rounded-3 overflow-hidden mb-3">
                <div class="table-responsive">
                    <table class="table ml-table align-middle mb-0">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Price</th>
                                <th width="80">Qty</th>
                                <th class="text-end">Total</th>
                            </tr>
                        </thead>
                        <tbody>${itemRows}</tbody>
                    </table>
                </div>
            </div>
            <div class="row g-3">
                <div class="col-md-6">
                    <div class="p-3 rounded-3 border h-100">
                        <div class="small fw-bold text-uppercase text-muted mb-2">Summary</div>
                        <div class="d-flex justify-content-between py-1 small"><span>Subtotal</span><strong>₱${formatMoney(sale.subtotal)}</strong></div>
                        ${discountRow}
                        <div class="d-flex justify-content-between py-1 small"><span>VAT (12%)</span><span>₱${formatMoney(sale.tax_amount)}</span></div>
                        <hr class="my-2" />
                        <div class="d-flex justify-content-between align-items-center"><span class="fw-bold">Grand Total</span><strong class="fs-5 text-success">₱${formatMoney(sale.grand_total)}</strong></div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="p-3 rounded-3 border h-100" style="background:#ecfdf5;border-color:#bbf7d0!important;">
                        <div class="small fw-bold text-uppercase text-success mb-2">Payment Details</div>
                        <div class="d-flex justify-content-between py-1 small"><span>Amount Received</span><strong>₱${formatMoney(sale.amount_received)}</strong></div>
                        <div class="d-flex justify-content-between py-1 small"><span>Change Given</span><strong class="text-success">₱${formatMoney(sale.change_given)}</strong></div>
                    </div>
                </div>
            </div>
        </div>`;
}
