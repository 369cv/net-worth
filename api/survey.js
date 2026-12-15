// /api/survey
//   POST { email, segment, currency, answers:{...}, complete, seconds, source }  -> upsert one response per email
//   GET  ?key=SURVEY_ADMIN_KEY [&format=csv]                                    -> aggregate results (or raw CSV)
const crypto = require('crypto');
const { sql, migrate } = require('./_lib/db');
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SEGS = ['individual', 'couple', 'business', 'realestate', 'wealth', 'advisor', 'employer'];
const clip = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

function cleanAnswers(a) {
  const out = {};
  if (!a || typeof a !== 'object') return out;
  for (const [k, v] of Object.entries(a).slice(0, 40)) {
    if (!/^[a-z_]{2,20}$/.test(k)) continue;
    if (typeof v === 'string') out[k] = clip(v, 600);
    else if (Array.isArray(v)) out[k] = v.filter(x => typeof x === 'string').slice(0, 12).map(x => clip(x, 120));
  }
  return out;
}
function keyOk(req) {
  const want = process.env.SURVEY_ADMIN_KEY || '';
  const got = String((req.query && req.query.key) || req.headers['x-admin-key'] || '');
  return want.length >= 16 && got.length === want.length && crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want));
}
function aggregate(rows) {
  const n = rows.length, done = rows.filter(r => r.complete).length;
  const count = (key, filter = () => true) => {
    const c = {}; let base = 0;
    for (const r of rows.filter(filter)) {
      const v = r.answers[key]; if (v == null || v === '') continue; base++;
      for (const x of Array.isArray(v) ? v : [v]) c[x] = (c[x] || 0) + 1;
    }
    return { base, values: Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ k, n: v, pct: base ? Math.round(v / base * 100) : 0 })) };
  };
  const seg = {}; rows.forEach(r => { seg[r.segment] = (seg[r.segment] || 0) + 1; });
  const keys = new Set(); rows.forEach(r => Object.keys(r.answers).forEach(k => keys.add(k)));
  const q = {}; for (const k of keys) if (k !== 'must') q[k] = count(k);
  const bySeg = {}; for (const s of Object.keys(seg)) bySeg[s] = { features: count('features', r => r.segment === s), disappoint: count('disappoint', r => r.segment === s), price_yes: count('price_yes', r => r.segment === s) };
  const vd = q.disappoint ? (q.disappoint.values.find(v => v.k === 'Very disappointed') || { pct: 0 }).pct : 0;
  const quotes = rows.filter(r => r.answers.must).slice(0, 50).map(r => ({ segment: r.segment, text: r.answers.must }));
  return { responses: n, completed: done, completion_pct: n ? Math.round(done / n * 100) : 0, very_disappointed_pct: vd,
    median_seconds: rows.length ? rows.map(r => r.seconds || 0).sort((a, b) => a - b)[Math.floor(rows.length / 2)] : 0,
    segments: seg, questions: q, by_segment: bySeg, quotes };
}
const csvCell = v => { const s = Array.isArray(v) ? v.join('; ') : v == null ? '' : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      if (!keyOk(req)) return res.status(401).json({ error: 'Unauthorized' });
      await migrate();
      const rows = await sql().query('select email, segment, currency, answers, complete, seconds, source, created_at from nw_survey order by created_at desc limit 20000');
      if (req.query && req.query.format === 'csv') {
        const keys = [...new Set(rows.flatMap(r => Object.keys(r.answers)))];
        const head = ['email', 'segment', 'currency', 'complete', 'seconds', 'source', 'created_at', ...keys];
        const body = rows.map(r => [r.email, r.segment, r.currency, r.complete, r.seconds, r.source, r.created_at && new Date(r.created_at).toISOString(), ...keys.map(k => r.answers[k])].map(csvCell).join(','));
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', 'attachment; filename="networth-survey.csv"');
        return res.status(200).send([head.join(','), ...body].join('\n'));
      }
      return res.status(200).json(aggregate(rows));
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const email = clip(b.email, 254).toLowerCase();
    if (!EMAIL.test(email)) return res.status(400).json({ error: 'Valid email required.' });
    const row = { email, segment: SEGS.includes(b.segment) ? b.segment : 'individual', currency: b.currency === 'AED' ? 'AED' : 'USD',
      answers: cleanAnswers(b.answers), complete: !!b.complete, seconds: Math.max(0, Math.min(36000, parseInt(b.seconds, 10) || 0)), source: clip(b.source, 60) || null };
    if (!process.env.DATABASE_URL && !process.env.POSTGRES_URL) { console.log('SURVEY_RESPONSE', JSON.stringify(row)); return res.status(202).json({ ok: true, stored: false }); }
    await migrate();
    await sql().query(
      `insert into nw_survey(email, segment, currency, answers, complete, seconds, source) values ($1,$2,$3,$4,$5,$6,$7)
       on conflict (email) do update set segment = excluded.segment, currency = excluded.currency, answers = excluded.answers,
         complete = nw_survey.complete or excluded.complete, seconds = excluded.seconds, updated_at = now()`,
      [row.email, row.segment, row.currency, JSON.stringify(row.answers), row.complete, row.seconds, row.source]);
    return res.status(200).json({ ok: true, stored: true });
  } catch (e) {
    if (!e.status) console.error('survey', e);
    return res.status(e.status || 500).json({ error: e.status ? e.message : 'Server error' });
  }
};
module.exports.aggregate = aggregate;
