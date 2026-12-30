const express = require('express');
const { rateLimit } = require('express-rate-limit');
const db = require('./db');
const { login, logout, requireAdmin } = require('./auth');
const { fail, text, oneOf } = require('./validate');

const api = express.Router();
const limit = (max, minutes, extra) => rateLimit({
  windowMs: minutes * 60_000, limit: max, standardHeaders: 'draft-7', legacyHeaders: false,
  message: { error: 'Too many requests, try again later' }, ...extra,
});

const today = () => new Date().toISOString().slice(0, 10);
const post = row => ({ ...row, tags: JSON.parse(row.tags) });
const allPosts = where => db.prepare(`SELECT * FROM posts ${where} ORDER BY date DESC, id DESC`).all().map(post);

api.use(limit(200, 1));
api.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  // Writes must be JSON: a plain cross-site HTML form cannot send that.
  if (!['GET', 'HEAD'].includes(req.method) && !req.headers['content-type']?.startsWith('application/json')) {
    return res.status(415).json({ error: 'JSON required' });
  }
  next();
});
// CSRF: browsers say where a request came from; refuse writes from other sites.
api.use((req, res, next) => {
  if (['GET', 'HEAD'].includes(req.method)) return next();
  const origin = req.get('origin');
  const site = req.get('sec-fetch-site');
  const foreign = (origin && URL.parse(origin)?.host !== req.get('host')) || site === 'cross-site' || site === 'same-site';
  if (foreign) return res.status(403).json({ error: 'Forbidden' });
  next();
});
api.use(express.json({ limit: '100kb' }));
// From here on req.body is always a plain object.
api.use((req, res, next) => {
  req.body ??= {};
  if (typeof req.body !== 'object' || Array.isArray(req.body)) return res.status(400).json({ error: 'Invalid body' });
  next();
});

// Stops spam from filling the disk, even when it comes from many IP addresses.
function ensureRoom(sql, max) {
  if (db.prepare(sql).get().n >= max) throw fail('Inbox is full, try again later', 503);
}

// ----- Public -----
api.get('/posts', (req, res) => res.json(allPosts("WHERE status = 'published'")));
api.get('/reviews', (req, res) => res.json(db.prepare("SELECT * FROM reviews WHERE status = 'approved' ORDER BY id DESC").all()));
api.get('/projects', (req, res) => res.json(db.prepare('SELECT * FROM projects ORDER BY id').all()));

api.post('/reviews', limit(5, 60), (req, res) => {
  const b = req.body;
  const name = text(b, 'name', 60, { required: true });
  const role = text(b, 'role', 80);
  const msg = text(b, 'msg', 600, { required: true });
  const rating = oneOf(Number(b.rating), [1, 2, 3, 4, 5], 'rating');
  ensureRoom("SELECT COUNT(*) AS n FROM reviews WHERE status = 'pending'", 200);
  db.prepare("INSERT INTO reviews (name, role, rating, msg, status) VALUES (?, ?, ?, ?, 'pending')").run(name, role, rating, msg);
  res.status(201).json({ ok: 1 });
});

api.post('/contact', limit(5, 60), (req, res) => {
  const b = req.body;
  ensureRoom('SELECT COUNT(*) AS n FROM messages', 2000);
  db.prepare('INSERT INTO messages (name, contact, type, budget, message, date) VALUES (?, ?, ?, ?, ?, ?)').run(
    text(b, 'name', 80, { required: true }), text(b, 'contact', 120, { required: true }),
    text(b, 'type', 40), text(b, 'budget', 40), text(b, 'message', 2000, { required: true }), today());
  res.status(201).json({ ok: 1 });
});

// ----- Auth -----
// Two limits: per IP address, and for all addresses together (slows distributed guessing).
api.post('/auth/login',
  limit(5, 15, { skipSuccessfulRequests: true }),
  limit(100, 15, { skipSuccessfulRequests: true, keyGenerator: () => 'all' }),
  login);
api.post('/auth/logout', logout);

// ----- Admin -----
const admin = express.Router();
api.use('/admin', requireAdmin, admin);

admin.param('id', (req, res, next, id) => (/^[1-9]\d{0,14}$/.test(id) ? next() : next(fail('Not found', 404))));

const slugify = s => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'post';
function uniqueSlug(title) {
  const base = slugify(title);
  const taken = db.prepare('SELECT 1 FROM posts WHERE slug = ?');
  let slug = base;
  for (let n = 2; taken.get(slug); n++) slug = `${base}-${n}`;
  return slug;
}

// Each resource: how to turn a request body into database columns.
const forms = {
  posts: b => {
    const tags = b?.tags ?? [];
    if (!Array.isArray(tags) || tags.length > 10 || tags.some(t => typeof t !== 'string' || t.length > 30)) throw fail('Invalid tags');
    return {
      title: text(b, 'title', 150, { required: true }),
      tags: JSON.stringify(tags),
      excerpt: text(b, 'excerpt', 300),
      content: text(b, 'content', 50_000, { required: true }),
      status: oneOf(b.status, ['published', 'draft'], 'status'),
    };
  },
  projects: b => {
    const link = text(b, 'link', 300);
    if (link && !/^https?:\/\//i.test(link)) throw fail('link must start with http:// or https://');
    return { title: text(b, 'title', 150, { required: true }), desc: text(b, 'desc', 1000), link };
  },
};

admin.get('/posts', (req, res) => res.json(allPosts('')));
for (const table of ['reviews', 'projects', 'messages']) {
  admin.get(`/${table}`, (req, res) => res.json(db.prepare(`SELECT * FROM ${table} ORDER BY id DESC`).all()));
}

const changed = result => { if (!result.changes) throw fail('Not found', 404); };
const cols = o => Object.keys(o).map(k => `"${k}"`);

for (const [table, read] of Object.entries(forms)) {
  admin.post(`/${table}`, (req, res) => {
    const data = read(req.body);
    if (table === 'posts') Object.assign(data, { slug: uniqueSlug(data.title), date: today() });
    const r = db.prepare(`INSERT INTO ${table} (${cols(data)}) VALUES (${cols(data).map(() => '?')})`).run(...Object.values(data));
    res.status(201).json({ id: Number(r.lastInsertRowid) });
  });
  admin.put(`/${table}/:id`, (req, res) => {
    const data = read(req.body);
    changed(db.prepare(`UPDATE ${table} SET ${cols(data).map(c => `${c} = ?`)} WHERE id = ?`).run(...Object.values(data), req.params.id));
    res.json({ ok: 1 });
  });
}

admin.patch('/reviews/:id', (req, res) => {
  const status = oneOf(req.body.status, ['approved', 'hidden', 'pending'], 'status');
  changed(db.prepare('UPDATE reviews SET status = ? WHERE id = ?').run(status, req.params.id));
  res.json({ ok: 1 });
});

for (const table of ['posts', 'reviews', 'projects', 'messages']) {
  admin.delete(`/${table}/:id`, (req, res) => {
    changed(db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(req.params.id));
    res.json({ ok: 1 });
  });
}

api.use((req, res) => res.status(404).json({ error: 'Not found' }));
api.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  // Only messages written by this app are shown; parser internals are not.
  res.status(status).json({ error: err.expose && !err.type ? err.message : status < 500 ? 'Bad request' : 'Server error' });
});

module.exports = api;
