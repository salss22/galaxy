import { getSql } from './_lib/db.js';

export default async function handler(req, res) {
  let databaseConnected = false;
  const sql = getSql();
  if (sql) {
    try {
      await sql`SELECT 1 AS ok`;
      databaseConnected = true;
    } catch (_) {
      databaseConnected = false;
    }
  }
  res.status(200).json({
    ok: true,
    service: 'mta-painel-site',
    version: '0.3.0-somente-site',
    databaseConfigured: Boolean(process.env.DATABASE_URL),
    databaseConnected,
    time: new Date().toISOString(),
  });
}
