// Tracking links made in the dashboard: honar-graphic.vercel.app/?s=<code>
const { pipe } = require('./_db');
const crypto = require('crypto');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const newCode = () => Array.from(crypto.randomBytes(5), (b) => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const pass = process.env.DASH_PASSWORD;
  if (!pass || !same(req.headers['x-dash-key'] || '', pass)) return res.status(401).json({ error: 'wrong password' });
  try {
    if (req.method === 'POST') {
      let d = req.body;
      if (typeof d === 'string') { try { d = JSON.parse(d); } catch { d = null; } }
      const name = String((d && d.name) || '').trim().slice(0, 60);
      if (!name) return res.status(400).json({ error: 'name required' });
      let code = String((d && d.code) || '').toLowerCase();
      if (code && !/^[a-z0-9]{2,12}$/.test(code)) return res.status(400).json({ error: 'bad code' });
      for (let i = 0; i < 5; i++) {
        const c = code || newCode();
        const ok = (await pipe([['HSETNX', 'links', c, JSON.stringify({ name, t: Date.now() })]]))[0];
        if (ok) return res.status(200).json({ code: c, name });
        if (code) return res.status(409).json({ error: 'code exists' });
      }
      return res.status(503).json({ error: 'try again' });
    }
    if (req.method === 'DELETE') {
      const code = String((req.query && req.query.code) || '');
      if (!/^[a-z0-9]{2,12}$/.test(code)) return res.status(400).end();
      await pipe([['HDEL', 'links', code]]);
      return res.status(200).json({ deleted: code });
    }
    const r = (await pipe([['HGETALL', 'links']]))[0] || [];
    const links = [];
    for (let i = 0; i < r.length; i += 2) { try { links.push(Object.assign({ code: r[i] }, JSON.parse(r[i + 1]))); } catch {} }
    links.sort((a, b) => b.t - a.t);
    res.status(200).json({ links });
  } catch (e) { res.status(503).json({ error: e.message }); }
};
