const { pipe } = require('./_db');
const crypto = require('crypto');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const pass = process.env.DASH_PASSWORD;
  if (!pass || !same(req.headers['x-dash-key'] || '', pass)) return res.status(401).json({ error: 'wrong password' });
  try {
    const ids = (await pipe([['ZREVRANGE', 'sessions', 0, 2999]]))[0] || [];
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
