// Authentication, PBKDF2 password hashing (Web Crypto), and D1 session/flash helpers

const SESSION_COOKIE = "mloot_session";
const SESSION_TTL_MS = 120 * 60 * 1000; // 120 minutes (matches Laravel .env SESSION_LIFETIME=120)
const PBKDF2_ITERATIONS = 100000;

export function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function timingSafeEqualBytes(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export async function hashPassword(password) {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const derived = new Uint8Array(
    await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt,
        iterations: PBKDF2_ITERATIONS,
        hash: "SHA-256",
      },
      keyMaterial,
      256,
    ),
  );
  return `pbkdf2_sha256$${PBKDF2_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(derived)}`;
}

export async function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== "string") return false;
  const parts = storedHash.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2_sha256") return false;
  const iterations = parseInt(parts[1], 10);
  if (!Number.isFinite(iterations) || iterations < 1000) return false;
  const salt = hexToBytes(parts[2]);
  const expected = hexToBytes(parts[3]);
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const derived = new Uint8Array(
    await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt,
        iterations,
        hash: "SHA-256",
      },
      keyMaterial,
      expected.length * 8,
    ),
  );
  return timingSafeEqualBytes(derived, expected);
}

export function generateSessionId() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

export function getCookie(request, name) {
  const header = request.headers.get("Cookie");
  if (!header) return null;
  const parts = header.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

export function buildSessionCookie(sessionId, request, maxAgeSeconds = SESSION_TTL_MS / 1000) {
  const url = new URL(request.url);
  const secure = url.protocol === "https:" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${encodeURIComponent(sessionId)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(maxAgeSeconds)}${secure}`;
}

export function buildClearSessionCookie(request) {
  const url = new URL(request.url);
  const secure = url.protocol === "https:" ? "; Secure" : "";
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}

export async function loadSession(request, db) {
  const sid = getCookie(request, SESSION_COOKIE);
  if (!sid) {
    return { id: null, user: null, flash: {} };
  }

  const now = Date.now();
  const row = await db
    .prepare(
      `SELECT s.id, s.user_id, s.flash, s.expires_at,
              u.username, u.fullname, u.email, u.role
       FROM sessions s
       LEFT JOIN users u ON u.id = s.user_id
       WHERE s.id = ? AND s.expires_at > ?`,
    )
    .bind(sid, now)
    .first();

  if (!row) {
    return { id: null, user: null, flash: {} };
  }

  let flash = {};
  if (row.flash) {
    try {
      flash = JSON.parse(row.flash) || {};
    } catch {
      flash = {};
    }
  }

  const user = row.user_id
    ? {
        id: row.user_id,
        username: row.username,
        fullname: row.fullname,
        email: row.email,
        role: row.role,
      }
    : null;

  return { id: row.id, user, flash };
}

export async function consumeFlash(sessionId, db) {
  if (!sessionId) return;
  await db
    .prepare("UPDATE sessions SET flash = NULL, expires_at = ? WHERE id = ?")
    .bind(Date.now() + SESSION_TTL_MS, sessionId)
    .run();
}

export async function setSession(db, { sessionId, userId, flash }) {
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  const flashJson = flash ? JSON.stringify(flash) : null;
  const sid = sessionId || generateSessionId();

  await db
    .prepare(
      `INSERT INTO sessions (id, user_id, flash, expires_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         user_id = excluded.user_id,
         flash = excluded.flash,
         expires_at = excluded.expires_at`,
    )
    .bind(sid, userId ?? null, flashJson, expiresAt)
    .run();

  return sid;
}

export async function destroySession(sessionId, db) {
  if (!sessionId) return;
  await db.prepare("DELETE FROM sessions WHERE id = ?").bind(sessionId).run();
}

export async function pruneExpiredSessions(db) {
  await db.prepare("DELETE FROM sessions WHERE expires_at <= ?").bind(Date.now()).run();
}
