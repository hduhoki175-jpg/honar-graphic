const { pipe } = require('./_db');
const TTL = 60 * 60 * 24 * 400; // keep visits ~13 months

function source(ref, utm, ua) {
  const u = (utm || '').toLowerCase(), r = (ref || '').toLowerCase(), a = ua || '';
  if (u) return u.includes('insta') || u === 'ig' ? 'Instagram' : u.includes('tik') || u === 'tt' ? 'TikTok' : u.includes('whats') || u === 'wa' ? 'WhatsApp' : u.includes('tele') || u === 'tg' ? 'Telegram' : u.includes('snap') || u === 'sc' ? 'Snapchat' : u.includes('face') || u === 'fb' ? 'Facebook' : u;
  if (/Instagram/.test(a) || r.includes('instagram.com')) return 'Instagram';
  if (/musical_ly|BytedanceWebview|TikTok/i.test(a) || r.includes('tiktok.com')) return 'TikTok';
  if (/FBAN|FBAV/.test(a) || r.includes('facebook.com') || r.includes('fb.')) return 'Facebook';
  if (/Snapchat/.test(a) || r.includes('snapchat')) return 'Snapchat';
  if (r.includes('t.me') || r.includes('telegram')) return 'Telegram';
  if (r.includes('whatsapp') || r.includes('wa.me')) return 'WhatsApp';
  if (r.includes('google.')) return 'Google';
  if (r.includes('linkedin') || r.includes('lnkd')) return 'LinkedIn';
  if (r.includes('twitter') || r.includes('t.co') || r.includes('x.com')) return 'X';
  if (r && !r.includes('honar-graphic')) { try { return new URL(r).hostname.replace(/^www\./, ''); } catch { return 'Other'; } }
  return 'Direct';
}
function device(ua) {
  const a = ua || '';
  const type = /iPad|Tablet/.test(a) ? 'Tablet' : /Mobi|iPhone|Android/.test(a) ? 'Mobile' : 'Desktop';
  const os = /iPhone|iPad|iOS/.test(a) ? 'iOS' : /Android/.test(a) ? 'Android' : /Mac OS X/.test(a) ? 'macOS' : /Windows/.test(a) ? 'Windows' : /Linux/.test(a) ? 'Linux' : 'Other';
  const br = /Instagram/.test(a) ? 'Instagram app' : /musical_ly|Bytedance|TikTok/i.test(a) ? 'TikTok app' : /FBAN|FBAV/.test(a) ? 'Facebook app'
    : /Edg\//.test(a) ? 'Edge' : /CriOS|Chrome\//.test(a) ? 'Chrome' : /Firefox|FxiOS/.test(a) ? 'Firefox' : /Safari\//.test(a) ? 'Safari' : 'Other';
  return { type, os, br };
}
const clean = (v, n = 200) => String(v == null ? '' : v).slice(0, n);
const dec = (v) => { try { return decodeURIComponent(v || ''); } catch { return v || ''; } };

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).end();
  let d = req.body;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch { d = null; } }
  if (!d || !/^[a-z0-9]{8,40}$/.test(d.sid || '') || !/^[a-z0-9]{8,40}$/.test(d.vid || '')) return res.status(400).end();
  const key = 's:' + d.sid, now = Date.now();
  const cmds = [];
  if (d.e === 'start') {
    const ua = clean(d.ua || req.headers['user-agent'], 400), dv = device(ua);
    const h = req.headers;
    cmds.push(['HSET', key, 'vid', d.vid, 'new', d.isNew ? '1' : '0', 't0', now, 'last', now, 'dur', 0, 'sl', '1',
      'src', source(d.ref, d.utm, ua), 'ref', clean(d.ref), 'utm', clean(d.utm, 60),
      'cc', clean(h['x-vercel-ip-country'], 4), 'city', clean(dec(h['x-vercel-ip-city']), 60), 'reg', clean(h['x-vercel-ip-country-region'], 10),
      'dev', dv.type, 'os', dv.os, 'br', dv.br, 'scr', clean(d.w, 6) + 'x' + clean(d.h, 6), 'tl', clean(d.tl, 20), 'host', clean(d.host, 60),
      'model', clean(d.model || ((ua.match(/Android [\d.]+; ([^;)]+)\)/) || [])[1] || '').replace(/^K$/, ''), 40)]);
    cmds.push(['EXPIRE', key, TTL]);
    cmds.push(['ZADD', 'sessions', now, d.sid]);
    cmds.push(['ZADD', 'active', now, d.sid]);
  } else if (d.e === 'ping' || d.e === 'click') {
    const dur = Math.max(0, Math.min(6 * 3600, parseInt(d.dur, 10) || 0));
    cmds.push(['HSET', key, 'last', now, 'dur', dur, 'sl', clean(d.sl, 40), 'lang', clean(d.lang, 4)]);
    cmds.push(['ZADD', 'active', now, d.sid]);
    if (d.e === 'click') cmds.push(['HINCRBY', key, 'c_' + clean(d.name, 12).replace(/[^a-z]/g, ''), 1]);
  } else return res.status(400).end();
  try { await pipe(cmds); res.status(204).end(); }
  catch (e) { res.status(503).json({ error: e.message }); }
};
