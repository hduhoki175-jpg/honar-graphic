const { pipe } = require('./_db');
const crypto = require('crypto');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const pass = process.env.DASH_PASSWORD;
  if (!pass || !same(req.headers['x-dash-key'] || '', pass)) return res.status(401).json({ error: 'wrong password' });
  const del = (req.query && req.query.del) || '';
  if (del) {
    if (!/^[a-z0-9]{8,40}$/.test(del)) return res.status(400).end();
    try { await pipe([['DEL', 's:' + del], ['ZREM', 'sessions', del]]); return res.status(200).json({ deleted: del }); }
    catch (e) { return res.status(503).json({ error: e.message }); }
  }
  try {
    // ?since=<ms> → only visits updated after that time (cheap auto-refresh); otherwise latest 3000
    const since = parseInt((req.query && req.query.since) || '0', 10);
    const ids = since
      ? ((await pipe([['ZREMRANGEBYSCORE', 'active', '-inf', Date.now() - 3 * 864e5], ['ZRANGEBYSCORE', 'active', since, '+inf']]))[1] || [])
      : ((await pipe([['ZREVRANGE', 'sessions', 0, 2999]]))[0] || []);
    const out = [];
    for (let i = 0; i < ids.length; i += 500) {
      const rows = await pipe(ids.slice(i, i + 500).map((id) => ['HGETALL', 's:' + id]));
      rows.forEach((r, k) => {
        if (!r || !r.length) return;
        const o = { id: ids[i + k] }; for (let j = 0; j < r.length; j += 2) o[r[j]] = r[j + 1];
        out.push(o);
      });
    }
    res.status(200).json({ sessions: out, now: Date.now() });
  } catch (e) { res.status(503).json({ error: e.message }); }
};
