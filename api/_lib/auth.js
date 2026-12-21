import crypto from 'node:crypto';
import { getSql, ensureSchema } from './db.js';

const SESSION_COOKIE = 'mta_panel_session';
const SESSION_DAYS = 7;

export function normalizeUsername(value) {
  const username = String(value || '').trim().toLowerCase();
  return /^[a-z0-9._-]{3,32}$/.test(username) ? username : null;
}

function parseCookies(req) {
  const cookies = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const index = part.indexOf('=');
    if (index > 0) cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return cookies;
}

function tokenHash(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export async function createSession(res, userId) {
  const sql = getSql();
  const token = crypto.randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql`
    INSERT INTO panel_sessions (token_hash, user_id, expires_at)
    VALUES (${tokenHash(token)}, ${userId}, ${expiresAt.toISOString()})`;
  res.setHeader('Set-Cookie',
    `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * 24 * 60 * 60}`);
}

export async function currentUser(req) {
  const sql = getSql();
  if (!sql) return null;
  const token = parseCookies(req)[SESSION_COOKIE];
  if (!token) return null;
  await ensureSchema(sql);
  const rows = await sql`
    SELECT u.id, u.username, u.display_name, u.role
    FROM panel_sessions s
    JOIN panel_users u ON u.id = s.user_id
    WHERE s.token_hash = ${tokenHash(token)}
      AND s.expires_at > now()
      AND u.is_active = true
    LIMIT 1`;
  if (!rows[0]) return null;
  return {
    id: rows[0].id,
    username: rows[0].username,
    displayName: rows[0].display_name,
    role: rows[0].role,
  };
}

export async function requireUser(req, res, roles = null) {
  const user = await currentUser(req);
  if (!user) {
    res.status(401).json({ ok: false, error: 'unauthorized', message: 'Entre novamente para continuar.' });
    return null;
  }
  if (roles && !roles.includes(user.role)) {
    res.status(403).json({ ok: false, error: 'forbidden', message: 'Seu cargo não permite esta ação.' });
    return null;
  }
  return user;
}

export async function destroySession(req, res) {
  const sql = getSql();
  const token = parseCookies(req)[SESSION_COOKIE];
  if (sql && token) {
    await ensureSchema(sql);
    await sql`DELETE FROM panel_sessions WHERE token_hash = ${tokenHash(token)}`;
  }
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
}
