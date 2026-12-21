import { getSql, ensureSchema } from '../_lib/db.js';
import { normalizeUsername, createSession } from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, message: 'Método não permitido.' });
  const sql = getSql();
  if (!sql) return res.status(503).json({ ok: false, message: 'Banco Neon não configurado na Vercel.' });

  const username = normalizeUsername(req.body?.username);
  const password = String(req.body?.password || '');
  if (!username || !password) return res.status(400).json({ ok: false, message: 'Informe usuário e senha.' });

  await ensureSchema(sql);
  const rows = await sql`
    SELECT id, username, display_name, role
    FROM panel_users
    WHERE username = ${username}
      AND is_active = true
      AND password_hash = crypt(${password}, password_hash)
    LIMIT 1`;
  const user = rows[0];
  if (!user) {
    return res.status(401).json({ ok: false, message: 'Usuário ou senha incorretos.' });
  }

  await sql`UPDATE panel_users SET last_login_at = now() WHERE id = ${user.id}`;
  await createSession(res, user.id);
  return res.status(200).json({
    ok: true,
    user: { username: user.username, displayName: user.display_name, role: user.role },
  });
}
