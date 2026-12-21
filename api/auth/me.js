import { requireUser } from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ ok: false, message: 'Método não permitido.' });
  const user = await requireUser(req, res);
  if (!user) return;
  return res.status(200).json({ ok: true, user });
}
