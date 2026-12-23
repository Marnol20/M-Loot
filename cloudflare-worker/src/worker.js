import {
  buildClearSessionCookie,
  buildSessionCookie,
  consumeFlash,
  destroySession,
  hashPassword,
  loadSession,
  pruneExpiredSessions,
  setSession,
  verifyPassword,
} from "./auth.js";
import {
  renderAdminDashboard,
  renderCashierDashboard,
  renderCustomersPage,
  renderLogin,
  renderProductsPage,
  renderReceiptContent,
  renderRegister,
  renderSalesPage,
  renderStartNewSale,
} from "./views.js";

const PAGE_SIZE = 10;

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
};

function htmlResponse(html, status = 200, isHead = false, extraHeaders = {}) {
  return new Response(isHead ? null : html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function redirect(location, cookie = null) {
  const headers = { Location: location, ...SECURITY_HEADERS };
  if (cookie) headers["Set-Cookie"] = cookie;
  return new Response(null, { status: 302, headers });
}

function isSameOriginMutation(request, url) {
  const origin = request.headers.get("Origin");
  if (origin) {
    return origin === url.origin;
  }
  const referer = request.headers.get("Referer");
  if (referer) {
    try {
      return new URL(referer).origin === url.origin;
    } catch {
      return false;
    }
  }
  return true;
}

async function parseForm(request) {
  const ct = request.headers.get("Content-Type") || "";
  if (ct.includes("application/x-www-form-urlencoded") || ct.includes("multipart/form-data")) {
    const fd = await request.formData();
    const out = {};
    for (const [k, v] of fd.entries()) {
      out[k] = typeof v === "string" ? v : "";
    }
    return out;
  }
  return {};
}

function getPage(url) {
  const p = parseInt(url.searchParams.get("page") || "1", 10);
  return Number.isFinite(p) && p > 0 ? p : 1;
}

function isEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || "").trim());
}

function isLettersAndSpaces(val) {
  return /^[a-zA-Z\s]+$/.test(String(val || "").trim());
}

async function flashRedirect(request, env, session, location, flash) {
  const sid = await setSession(env.DB, {
    sessionId: session.id,
    userId: session.user?.id ?? null,
    flash,
  });
  return redirect(location, buildSessionCookie(sid, request));
}

function requireAuth(session, requiredRole = null) {
  if (!session.user) {
    return redirect("/login");
  }
  if (requiredRole) {
    const userRole = String(session.user.role || "").toLowerCase();
    if (userRole !== requiredRole) {
      return redirect(userRole === "admin" ? "/admin-dashboard" : "/cashier-dashboard");
    }
  }
  return null;
}

async function handleCustomersList(role, url, env, session, ctx, isHead) {
  const authRes = requireAuth(session, role);
  if (authRes) return authRes;
  const page = getPage(url);
  const offset = (page - 1) * PAGE_SIZE;

  const [countRow, rowsRes] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS cnt FROM customers").first(),
    env.DB.prepare("SELECT * FROM customers ORDER BY id ASC LIMIT ? OFFSET ?")
      .bind(PAGE_SIZE, offset)
      .all(),
  ]);

  const total = Number(countRow?.cnt || 0);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const flash = session.flash || {};
  if (!isHead && session.id && Object.keys(flash).length > 0) {
    ctx.waitUntil(consumeFlash(session.id, env.DB));
  }

  return htmlResponse(
    renderCustomersPage({
      role,
      customers: rowsRes.results || [],
      page,
      total,
      totalPages,
      flash,
    }),
    200,
    isHead,
  );
}

async function validateCustomer(db, body, excludeId = null) {
  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const address = (body.address || "").trim();
  const phone = (body.phone || "").trim();
  const errors = {};

  if (!name) {
    errors.name = "The name field is required.";
  } else if (!isLettersAndSpaces(name)) {
    errors.name = "The name may only contain letters and spaces (no numbers or symbols).";
  } else {
    const dup = excludeId
      ? await db.prepare("SELECT id FROM customers WHERE name = ? AND id != ?").bind(name, excludeId).first()
      : await db.prepare("SELECT id FROM customers WHERE name = ?").bind(name).first();
    if (dup) errors.name = "This customer name is already registered.";
  }

  if (!email || !isEmail(email)) {
    errors.email = "Please enter a valid email address.";
  } else {
    const dup = excludeId
      ? await db.prepare("SELECT id FROM customers WHERE email = ? AND id != ?").bind(email, excludeId).first()
      : await db.prepare("SELECT id FROM customers WHERE email = ?").bind(email).first();
    if (dup) errors.email = "The email address is already in use.";
  }

  if (!address) {
    errors.address = "The address field cannot be empty.";
  }

  if (!phone || !/^\d{1,20}$/.test(phone)) {
    errors.phone = "Phone must contain 1 to 20 digits.";
  } else {
    const dup = excludeId
      ? await db.prepare("SELECT id FROM customers WHERE phone = ? AND id != ?").bind(phone, excludeId).first()
      : await db.prepare("SELECT id FROM customers WHERE phone = ?").bind(phone).first();
    if (dup) errors.phone = "This phone number is already registered.";
  }

  return { data: { name, email, address, phone }, errors };
}

async function handleCustomerAdd(role, basePath, request, env, session) {
  const authRes = requireAuth(session, role);
  if (authRes) return authRes;
  const body = await parseForm(request);
  const { data, errors } = await validateCustomer(env.DB, body);
  if (Object.keys(errors).length > 0) {
    return flashRedirect(request, env, session, basePath, { errors, old: data });
  }
  await env.DB.prepare(
    "INSERT INTO customers (name, email, address, phone) VALUES (?, ?, ?, ?)",
  )
    .bind(data.name, data.email, data.address, data.phone)
    .run();

  return flashRedirect(request, env, session, basePath, {
    success: "Customer record created successfully!",
  });
}

async function handleCustomerEdit(role, basePath, id, request, env, session) {
  const authRes = requireAuth(session, role);
  if (authRes) return authRes;
  const body = await parseForm(request);
  const { data, errors } = await validateCustomer(env.DB, body, id);
  if (Object.keys(errors).length > 0) {
    const firstErr = Object.values(errors)[0];
    return flashRedirect(request, env, session, basePath, { error: firstErr });
  }
  await env.DB.prepare(
    "UPDATE customers SET name = ?, email = ?, address = ?, phone = ?, updated_at = datetime('now') WHERE id = ?",
  )
    .bind(data.name, data.email, data.address, data.phone, id)
    .run();

  return flashRedirect(request, env, session, basePath, {
    success: "Customer record updated successfully!",
  });
}

async function handleCustomerDelete(role, basePath, id, request, env, session) {
  const authRes = requireAuth(session, role);
  if (authRes) return authRes;

  const hasSales = await env.DB.prepare(
    "SELECT id FROM sales WHERE customer_id = ? LIMIT 1",
  )
    .bind(id)
    .first();

  if (hasSales) {
    return flashRedirect(request, env, session, basePath, {
      error: "Cannot delete customer: This person has existing transaction records.",
    });
  }

  await env.DB.prepare("DELETE FROM customers WHERE id = ?").bind(id).run();
  return flashRedirect(request, env, session, basePath, {
    success: "Customer deleted successfully!",
  });
}

async function handleSalesList(role, url, env, session, isHead) {
  const authRes = requireAuth(session, role);
  if (authRes) return authRes;
  const page = getPage(url);
  const offset = (page - 1) * PAGE_SIZE;

  const [countRow, rowsRes] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS cnt FROM sales").first(),
    env.DB.prepare(
      `SELECT s.*, c.name AS customer_name
       FROM sales s
       LEFT JOIN customers c ON c.id = s.customer_id
       ORDER BY s.created_at DESC, s.id DESC
       LIMIT ? OFFSET ?`,
    )
      .bind(PAGE_SIZE, offset)
      .all(),
  ]);

  const total = Number(countRow?.cnt || 0);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return htmlResponse(
    renderSalesPage({
      role,
      sales: rowsRes.results || [],
      page,
      total,
      totalPages,
    }),
    200,
    isHead,
  );
}

async function handleSaleShow(role, id, url, env, session, isHead) {
  const authRes = requireAuth(session, role);
  if (authRes) return authRes;

  const sale = await env.DB.prepare(
    `SELECT s.*, c.name AS customer_name, u.username AS cashier_username
     FROM sales s
     LEFT JOIN customers c ON c.id = s.customer_id
     LEFT JOIN users u ON u.id = s.user_id
     WHERE s.id = ?`,
  )
    .bind(id)
    .first();

  if (!sale) {
    return new Response("Sale not found", { status: 404, headers: SECURITY_HEADERS });
  }

  const itemsRes = await env.DB.prepare(
    `SELECT si.*, p.name AS product_name
     FROM sales_items si
     LEFT JOIN products p ON p.id = si.product_id
     WHERE si.sale_id = ?
     ORDER BY si.id ASC`,
  )
    .bind(id)
    .all();

  const content = renderReceiptContent({ sale, items: itemsRes.results || [] });
  if (url.searchParams.has("ajax")) {
    return htmlResponse(content, 200, isHead);
  }
  return htmlResponse(
    `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Receipt</title><link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" /></head><body class="p-4">${content}</body></html>`,
    200,
    isHead,
  );
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method.toUpperCase();
    const isHead = method === "HEAD";
    const isGet = method === "GET" || isHead;

    try {
      // Static assets fallback when routed to worker
      if (env.ASSETS && (path.startsWith("/assets/") || path === "/favicon.ico" || path === "/favicon.png")) {
        if (path === "/favicon.ico") {
          const favUrl = new URL(request.url);
          favUrl.pathname = "/favicon.png";
          return env.ASSETS.fetch(new Request(favUrl.toString(), request));
        }
        return env.ASSETS.fetch(request);
      }

      // Cross-site request check on state-changing methods
      if (!isGet && !isSameOriginMutation(request, url)) {
        return new Response("Forbidden: invalid origin", {
          status: 403,
          headers: SECURITY_HEADERS,
        });
      }

      // Periodically prune expired sessions without blocking response
      if (Math.random() < 0.05) {
        ctx.waitUntil(pruneExpiredSessions(env.DB));
      }

      const session = await loadSession(request, env.DB);

      // Default page
      if (path === "/" && isGet) {
        if (session.user) {
          const r = String(session.user.role || "").toLowerCase();
          return redirect(r === "admin" ? "/admin-dashboard" : "/cashier-dashboard");
        }
        return redirect("/login");
      }

      // Login
      if (path === "/login" && isGet) {
        const adminCountRow = await env.DB.prepare(
          "SELECT COUNT(*) AS cnt FROM users WHERE LOWER(role) = 'admin'",
        ).first();
        const isFirstSetup = Number(adminCountRow?.cnt || 0) === 0;
        const flash = session.flash || {};
        if (!isHead && session.id && Object.keys(flash).length > 0) {
          ctx.waitUntil(consumeFlash(session.id, env.DB));
        }
        return htmlResponse(renderLogin(flash, isFirstSetup), 200, isHead);
      }

      if (path === "/login" && method === "POST") {
        const body = await parseForm(request);
        const loginInput = (body.login || "").trim();
        const password = body.password || "";

        if (!loginInput || !password) {
          return flashRedirect(request, env, session, "/login", {
            errors: {
              login: !loginInput ? "Username or email is required." : undefined,
              password: !password ? "Password is required." : undefined,
            },
            old: { login: loginInput },
          });
        }

        const column = isEmail(loginInput) ? "email" : "username";
        const user = await env.DB.prepare(
          `SELECT * FROM users WHERE ${column} = ? LIMIT 1`,
        )
          .bind(loginInput)
          .first();

        if (!user || !(await verifyPassword(password, user.password))) {
          return flashRedirect(request, env, session, "/login", {
            errors: { login: "Invalid credentials" },
            old: { login: loginInput },
          });
        }

        const role = String(user.role || "").toLowerCase();
        if (role !== "admin" && role !== "cashier") {
          return flashRedirect(request, env, session, "/login", {
            errors: { login: "Login successful, but role is undefined." },
          });
        }

        if (session.id) {
          ctx.waitUntil(destroySession(session.id, env.DB));
        }
        const newSid = await setSession(env.DB, {
          sessionId: null,
          userId: user.id,
          flash: null,
        });

        const dest = role === "admin" ? "/admin-dashboard" : "/cashier-dashboard";
        return redirect(dest, buildSessionCookie(newSid, request));
      }

      // Logout (GET and POST)
      if (path === "/logout") {
        if (session.id) {
          await destroySession(session.id, env.DB);
        }
        return redirect("/login", buildClearSessionCookie(request));
      }

      // Register (accessible when logged out or when logged in as admin)
      if (path === "/register" && (isGet || method === "POST")) {
        const [countRow, adminCountRow] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) AS cnt FROM users").first(),
          env.DB.prepare("SELECT COUNT(*) AS cnt FROM users WHERE LOWER(role) = 'admin'").first(),
        ]);
        const total = Number(countRow?.cnt || 0);
        const adminTotal = Number(adminCountRow?.cnt || 0);
        const isAdmin = String(session.user?.role || "").toLowerCase() === "admin";
        if (session.user && !isAdmin) {
          return redirect("/cashier-dashboard");
        }

        if (isGet) {
          const page = getPage(url);
          const offset = (page - 1) * PAGE_SIZE;
          const rowsRes = await env.DB.prepare(
            "SELECT id, username, fullname, email, role FROM users ORDER BY id ASC LIMIT ? OFFSET ?",
          )
            .bind(PAGE_SIZE, offset)
            .all();

          const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
          const flash = session.flash || {};
          if (!isHead && session.id && Object.keys(flash).length > 0) {
            ctx.waitUntil(consumeFlash(session.id, env.DB));
          }

          return htmlResponse(
            renderRegister({
              cashiers: rowsRes.results || [],
              page,
              totalPages,
              adminTotal,
              user: session.user,
              flash,
            }),
            200,
            isHead,
          );
        }

        const body = await parseForm(request);
        const username = (body.username || "").trim();
        const fullname = (body.fullname || "").trim();
        const email = (body.email || "").trim();
        const password = body.password || "";
        const passwordConfirmation = body.password_confirmation || "";
        const role = (body.role || "").trim().toLowerCase();
        const errors = {};

        if (!username) {
          errors.username = "The username field is required.";
        } else {
          const dup = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username).first();
          if (dup) errors.username = "The Username has already been taken.";
        }

        if (!fullname) {
          errors.fullname = "The fullname field is required.";
        } else if (!isLettersAndSpaces(fullname)) {
          errors.fullname = "The fullname may only contain letters and spaces.";
        } else {
          const dup = await env.DB.prepare("SELECT id FROM users WHERE fullname = ?").bind(fullname).first();
          if (dup) errors.fullname = "This Full Name is already registered.";
        }

        if (!email || !isEmail(email)) {
          errors.email = "Please enter a valid email address.";
        } else {
          const dup = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
          if (dup) errors.email = "The Email has already been used.";
        }

        if (password.length < 6) {
          errors.password = "The password must be at least 6 characters.";
        } else if (password !== passwordConfirmation) {
          errors.password = "The password confirmation does not match.";
        }

        if (role !== "admin" && role !== "cashier") {
          errors.role = "Please select a valid role.";
        }

        if (Object.keys(errors).length > 0) {
          return flashRedirect(request, env, session, "/register", {
            errors,
            old: { username, fullname, email, role },
          });
        }

        const hashed = await hashPassword(password);
        await env.DB.prepare(
          "INSERT INTO users (username, fullname, email, password, role) VALUES (?, ?, ?, ?, ?)",
        )
          .bind(username, fullname, email, hashed, role)
          .run();

        const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
        const target = !session.user ? "/login" : "/register";
        return flashRedirect(request, env, session, target, {
          success: `${roleLabel} account created successfully!`,
        });
      }

      // Dashboards
      if (path === "/admin-dashboard" && isGet) {
        const authRes = requireAuth(session, "admin");
        if (authRes) return authRes;
        const [todaySales, allSales, custRow, prodRow, cashierRow] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) AS cnt, COALESCE(SUM(grand_total), 0) AS total FROM sales WHERE date(created_at) = date('now')").first(),
          env.DB.prepare("SELECT COUNT(*) AS cnt, COALESCE(SUM(grand_total), 0) AS total FROM sales").first(),
          env.DB.prepare("SELECT COUNT(*) AS cnt FROM customers").first(),
          env.DB.prepare("SELECT COUNT(*) AS total, COALESCE(SUM(CASE WHEN quantity > 0 THEN 1 ELSE 0 END), 0) AS in_stock FROM products").first(),
          env.DB.prepare("SELECT COUNT(*) AS cnt FROM users WHERE LOWER(role) = 'cashier'").first(),
        ]);
        const stats = {
          todaySales: Number(todaySales?.total || 0),
          todayOrders: Number(todaySales?.cnt || 0),
          totalSales: Number(allSales?.total || 0),
          totalOrders: Number(allSales?.cnt || 0),
          customers: Number(custRow?.cnt || 0),
          products: Number(prodRow?.total || 0),
          inStockProducts: Number(prodRow?.in_stock || 0),
          cashiers: Number(cashierRow?.cnt || 0),
        };
        return htmlResponse(renderAdminDashboard(session.user, stats), 200, isHead);
      }

      if (path === "/cashier-dashboard" && isGet) {
        const authRes = requireAuth(session, "cashier");
        if (authRes) return authRes;
        const [todaySales, allSales, custRow, prodRow] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) AS cnt, COALESCE(SUM(grand_total), 0) AS total FROM sales WHERE date(created_at) = date('now')").first(),
          env.DB.prepare("SELECT COUNT(*) AS cnt, COALESCE(SUM(grand_total), 0) AS total FROM sales").first(),
          env.DB.prepare("SELECT COUNT(*) AS cnt FROM customers").first(),
          env.DB.prepare("SELECT COUNT(*) AS total, COALESCE(SUM(CASE WHEN quantity > 0 THEN 1 ELSE 0 END), 0) AS in_stock FROM products").first(),
        ]);
        const stats = {
          todaySales: Number(todaySales?.total || 0),
          todayOrders: Number(todaySales?.cnt || 0),
          totalSales: Number(allSales?.total || 0),
          totalOrders: Number(allSales?.cnt || 0),
          customers: Number(custRow?.cnt || 0),
          products: Number(prodRow?.total || 0),
          inStockProducts: Number(prodRow?.in_stock || 0),
        };
        return htmlResponse(renderCashierDashboard(session.user, stats), 200, isHead);
      }

      // Customers - Admin
      if (path === "/customers-admin" && isGet) {
        return handleCustomersList("admin", url, env, session, ctx, isHead);
      }
      if (path === "/customers-admin/add" && method === "POST") {
        return handleCustomerAdd("admin", "/customers-admin", request, env, session);
      }
      let m = path.match(/^\/customers-admin\/edit\/(\d+)$/);
      if (m && (method === "POST" || method === "PUT")) {
        return handleCustomerEdit("admin", "/customers-admin", Number(m[1]), request, env, session);
      }
      m = path.match(/^\/customers-admin\/delete\/(\d+)$/);
      if (m && (method === "POST" || method === "DELETE")) {
        return handleCustomerDelete("admin", "/customers-admin", Number(m[1]), request, env, session);
      }

      // Customers - Cashier
      if (path === "/customers-cashier" && isGet) {
        return handleCustomersList("cashier", url, env, session, ctx, isHead);
      }
      if (path === "/customers-cashier/add" && method === "POST") {
        return handleCustomerAdd("cashier", "/customers-cashier", request, env, session);
      }
      m = path.match(/^\/customers-cashier\/edit\/(\d+)$/);
      if (m && (method === "POST" || method === "PUT")) {
        return handleCustomerEdit("cashier", "/customers-cashier", Number(m[1]), request, env, session);
      }
      m = path.match(/^\/customers-cashier\/delete\/(\d+)$/);
      if (m && (method === "POST" || method === "DELETE")) {
        return handleCustomerDelete("cashier", "/customers-cashier", Number(m[1]), request, env, session);
      }

      // Products (Admin only)
      if (path === "/products" && isGet) {
        const authRes = requireAuth(session, "admin");
        if (authRes) return authRes;
        const page = getPage(url);
        const offset = (page - 1) * PAGE_SIZE;

        const [countRow, rowsRes] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) AS cnt FROM products").first(),
          env.DB.prepare("SELECT * FROM products ORDER BY id ASC LIMIT ? OFFSET ?")
            .bind(PAGE_SIZE, offset)
            .all(),
        ]);

        const total = Number(countRow?.cnt || 0);
        const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
        const flash = session.flash || {};
        if (!isHead && session.id && Object.keys(flash).length > 0) {
          ctx.waitUntil(consumeFlash(session.id, env.DB));
        }

        return htmlResponse(
          renderProductsPage({
            products: rowsRes.results || [],
            page,
            total,
            totalPages,
            flash,
          }),
          200,
          isHead,
        );
      }

      if (path === "/products/add" && method === "POST") {
        const authRes = requireAuth(session, "admin");
        if (authRes) return authRes;
        const body = await parseForm(request);
        const name = (body.name || "").trim();
        const sku = (body.sku || "").trim();
        const price = Number(body.price);
        const quantity = parseInt(body.quantity, 10);
        const errors = {};

        if (!name) {
          errors.name = "Product name is required.";
        } else {
          const dup = await env.DB.prepare("SELECT id FROM products WHERE name = ?").bind(name).first();
          if (dup) errors.name = "This product name already exists.";
        }

        if (!sku) {
          errors.sku = "SKU is required.";
        } else {
          const dup = await env.DB.prepare("SELECT id FROM products WHERE sku = ?").bind(sku).first();
          if (dup) errors.sku = "This SKU is already in use.";
        }

        if (!Number.isFinite(price) || price < 0 || price > 999999.99) {
          errors.price = "Enter a valid price between 0 and 999,999.99.";
        }
        if (!Number.isInteger(quantity) || quantity < 0) {
          errors.quantity = "Quantity must be a non-negative integer.";
        }

        if (Object.keys(errors).length > 0) {
          return flashRedirect(request, env, session, "/products", {
            errors,
            old: { name, sku, price: body.price, quantity: body.quantity },
          });
        }

        await env.DB.prepare(
          "INSERT INTO products (name, sku, price, quantity) VALUES (?, ?, ?, ?)",
        )
          .bind(name, sku, price, quantity)
          .run();

        return flashRedirect(request, env, session, "/products", {
          success: "Product added successfully!",
        });
      }

      m = path.match(/^\/products\/update\/(\d+)$/);
      if (m && (method === "POST" || method === "PUT")) {
        const authRes = requireAuth(session, "admin");
        if (authRes) return authRes;
        const id = Number(m[1]);
        const body = await parseForm(request);
        const name = (body.name || "").trim();
        const sku = (body.sku || "").trim();
        const price = Number(body.price);
        const quantity = parseInt(body.quantity, 10);

        if (!name || !sku || !Number.isFinite(price) || price < 0 || price > 999999.99 || !Number.isInteger(quantity) || quantity < 0) {
          return flashRedirect(request, env, session, "/products", {
            error: "Please provide valid product details.",
          });
        }

        const dupName = await env.DB.prepare("SELECT id FROM products WHERE name = ? AND id != ?").bind(name, id).first();
        if (dupName) {
          return flashRedirect(request, env, session, "/products", {
            error: "This product name already exists.",
          });
        }
        const dupSku = await env.DB.prepare("SELECT id FROM products WHERE sku = ? AND id != ?").bind(sku, id).first();
        if (dupSku) {
          return flashRedirect(request, env, session, "/products", {
            error: "This SKU is already in use.",
          });
        }

        await env.DB.prepare(
          "UPDATE products SET name = ?, sku = ?, price = ?, quantity = ?, updated_at = datetime('now') WHERE id = ?",
        )
          .bind(name, sku, price, quantity, id)
          .run();

        return flashRedirect(request, env, session, "/products", {
          success: "Product updated successfully!",
        });
      }

      m = path.match(/^\/products\/delete\/(\d+)$/);
      if (m && (method === "POST" || method === "DELETE")) {
        const authRes = requireAuth(session, "admin");
        if (authRes) return authRes;
        const id = Number(m[1]);

        const linked = await env.DB.prepare(
          "SELECT id FROM sales_items WHERE product_id = ? LIMIT 1",
        )
          .bind(id)
          .first();

        if (linked) {
          return flashRedirect(request, env, session, "/products", {
            error: "Cannot delete product: This item is linked to existing transaction records.",
          });
        }

        await env.DB.prepare("DELETE FROM products WHERE id = ?").bind(id).run();
        return flashRedirect(request, env, session, "/products", {
          success: "Product deleted successfully!",
        });
      }

      // Start New Sale (POS Screen - Cashier)
      if (path === "/start-new-sale" && isGet) {
        const authRes = requireAuth(session, "cashier");
        if (authRes) return authRes;

        const [customersRes, productsRes] = await Promise.all([
          env.DB.prepare("SELECT id, name FROM customers ORDER BY name ASC").all(),
          env.DB.prepare("SELECT id, name, price, quantity FROM products ORDER BY name ASC").all(),
        ]);

        const flash = session.flash || {};
        if (!isHead && session.id && Object.keys(flash).length > 0) {
          ctx.waitUntil(consumeFlash(session.id, env.DB));
        }

        return htmlResponse(
          renderStartNewSale({
            customers: customersRes.results || [],
            products: productsRes.results || [],
            user: session.user,
            flash,
          }),
          200,
          isHead,
        );
      }

      // Checkout (Server-validated pricing, totals, and stock)
      if (path === "/checkout" && method === "POST") {
        const authRes = requireAuth(session, "cashier");
        if (authRes) return authRes;

        const body = await parseForm(request);
        let rawItems = [];
        try {
          rawItems = JSON.parse(body.items_json || "[]");
        } catch {
          rawItems = [];
        }

        if (!Array.isArray(rawItems) || rawItems.length === 0) {
          return flashRedirect(request, env, session, "/start-new-sale", {
            error: "Cart is empty.",
          });
        }

        // Aggregate quantities by product ID and verify stock & authoritative prices from DB
        const qtyByProduct = new Map();
        for (const item of rawItems) {
          const prodId = parseInt(item?.id, 10);
          const qty = parseInt(item?.qty, 10);
          if (!Number.isInteger(prodId) || prodId <= 0 || !Number.isInteger(qty) || qty <= 0) {
            return flashRedirect(request, env, session, "/start-new-sale", {
              error: "Invalid item or quantity in cart.",
            });
          }
          qtyByProduct.set(prodId, (qtyByProduct.get(prodId) || 0) + qty);
        }

        const verifiedItems = [];
        let subtotal = 0;

        for (const [prodId, qty] of qtyByProduct.entries()) {
          const prod = await env.DB.prepare("SELECT id, name, price, quantity FROM products WHERE id = ?")
            .bind(prodId)
            .first();
          if (!prod) {
            return flashRedirect(request, env, session, "/start-new-sale", {
              error: "One or more products in the cart no longer exist.",
            });
          }
          if (qty > Number(prod.quantity)) {
            return flashRedirect(request, env, session, "/start-new-sale", {
              error: `Insufficient stock for ${prod.name}. Only ${prod.quantity} available.`,
            });
          }
          const unitPrice = Number(prod.price);
          const lineTotal = Math.round(qty * unitPrice * 100) / 100;
          subtotal = Math.round((subtotal + lineTotal) * 100) / 100;
          verifiedItems.push({ prodId, name: prod.name, qty, unitPrice, lineTotal });
        }

        const customerIdRaw = parseInt(body.customer_id || "0", 10);
        let customerId = null;
        if (Number.isInteger(customerIdRaw) && customerIdRaw > 0) {
          const cust = await env.DB.prepare("SELECT id FROM customers WHERE id = ?").bind(customerIdRaw).first();
          if (cust) customerId = cust.id;
        }

        const rawDiscount = Number(body.discount_amount || 0);
        const discountAmount = Math.round(Math.min(subtotal, Math.max(0, Number.isFinite(rawDiscount) ? rawDiscount : 0)) * 100) / 100;
        const grandTotal = Math.round((subtotal - discountAmount) * 100) / 100;
        const taxAmount = Math.round((grandTotal - grandTotal / 1.12) * 100) / 100;
        const amountReceived = Math.round(Math.max(0, Number(body.amount_received || 0)) * 100) / 100;

        if (amountReceived + 0.001 < grandTotal) {
          return flashRedirect(request, env, session, "/start-new-sale", {
            error: "Insufficient payment amount.",
          });
        }
        const changeGiven = Math.round(Math.max(0, amountReceived - grandTotal) * 100) / 100;

        const saleInsert = await env.DB.prepare(
          `INSERT INTO sales (
             customer_id, user_id, subtotal, discount_amount, tax_rate,
             tax_amount, grand_total, total_amount, amount_received, change_given
           ) VALUES (?, ?, ?, ?, 12, ?, ?, ?, ?, ?)`,
        )
          .bind(
            customerId,
            session.user.id,
            subtotal,
            discountAmount,
            taxAmount,
            grandTotal,
            grandTotal,
            amountReceived,
            changeGiven,
          )
          .run();

        const saleId = saleInsert.meta.last_row_id;
        const statements = [];
        const receiptItems = [];

        for (const item of verifiedItems) {
          statements.push(
            env.DB.prepare(
              `INSERT INTO sales_items (sale_id, product_id, quantity, unit_price_at_sale, line_total)
               VALUES (?, ?, ?, ?, ?)`,
            ).bind(saleId, item.prodId, item.qty, item.unitPrice, item.lineTotal),
          );
          statements.push(
            env.DB.prepare(
              "UPDATE products SET quantity = quantity - ?, updated_at = datetime('now') WHERE id = ? AND quantity >= ?",
            ).bind(item.qty, item.prodId, item.qty),
          );
          receiptItems.push({
            product: { name: item.name },
            quantity: item.qty,
            unit_price_at_sale: item.unitPrice,
            line_total: item.lineTotal,
          });
        }

        if (statements.length > 0) {
          await env.DB.batch(statements);
        }

        return flashRedirect(request, env, session, "/start-new-sale", {
          print_sale: {
            id: saleId,
            subtotal,
            tax_amount: taxAmount,
            discount_amount: discountAmount,
            grand_total: grandTotal,
            amount_received: amountReceived,
            change_given: changeGiven,
            items: receiptItems,
          },
        });
      }

      // Sales History
      if (path === "/sales-admin" && isGet) {
        return handleSalesList("admin", url, env, session, isHead);
      }
      m = path.match(/^\/sales-admin\/(\d+)$/);
      if (m && isGet) {
        return handleSaleShow("admin", Number(m[1]), url, env, session, isHead);
      }

      if (path === "/sales-cashier" && isGet) {
        return handleSalesList("cashier", url, env, session, isHead);
      }
      m = path.match(/^\/sales-cashier\/(\d+)$/);
      if (m && isGet) {
        return handleSaleShow("cashier", Number(m[1]), url, env, session, isHead);
      }

      return new Response("Not Found", { status: 404, headers: SECURITY_HEADERS });
    } catch (err) {
      console.error(
        JSON.stringify({
          level: "error",
          path,
          method,
          message: err instanceof Error ? err.message : String(err),
        }),
      );
      return new Response("Internal Server Error", { status: 500, headers: SECURITY_HEADERS });
    }
  },
};
