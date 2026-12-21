import { destroySession } from '../_lib/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, message: 'Método não permitido.' });
  await destroySession(req, res);
  return res.status(200).json({ ok: true });
}
