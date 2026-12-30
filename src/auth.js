const crypto = require('crypto');
const db = require('./db');
const { parseHash, verifyPassword } = require('./password');

const EMAIL = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const HASH = parseHash(process.env.ADMIN_PASSWORD_HASH);
if (!EMAIL || !HASH) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD_HASH in .env (create the hash with: npm run hash)');
  process.exit(1);
}

const PROD = process.env.NODE_ENV === 'production';
const MAX_AGE = 8 * 60 * 60 * 1000; // absolute session lifetime
const IDLE = 60 * 60 * 1000;        // logged out after 1 hour without activity
const COOKIE = PROD ? '__Host-sid' : 'sid';
const cookie = { httpOnly: true, sameSite: 'strict', secure: PROD, path: PROD ? '/' : '/api' };
const pattern = new RegExp(`(?:^|;\\s*)${COOKIE}=([a-f0-9]{64})(?:;|$)`);

const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const readToken = req => pattern.exec(req.headers.cookie || '')?.[1];
const drop = token => db.prepare('DELETE FROM sessions WHERE token = ?').run(sha(token));

// Each scrypt run uses 128 MB, so only a few may run at once.
let busy = 0;

async function login(req, res) {
  const { email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 200) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  if (busy >= 2) return res.status(503).json({ error: 'Server busy, try again' });

  let passOk;
  busy++;
  try { passOk = await verifyPassword(password, HASH); }
  finally { busy--; }

  if (!passOk || email.trim().toLowerCase() !== EMAIL) {
    console.warn(`[security] failed login from ${req.ip} at ${new Date().toISOString()}`);
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const old = readToken(req);
  if (old) drop(old);
  const now = Date.now();
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('DELETE FROM sessions WHERE expires < ? OR seen < ?').run(now, now - IDLE);
  db.prepare('INSERT INTO sessions (token, expires, seen) VALUES (?, ?, ?)').run(sha(token), now + MAX_AGE, now);
  res.cookie(COOKIE, token, { ...cookie, maxAge: MAX_AGE }).json({ ok: 1 });
}

function logout(req, res) {
  const token = readToken(req);
  if (token) drop(token);
  res.clearCookie(COOKIE, cookie).json({ ok: 1 });
}

function requireAdmin(req, res, next) {
  const token = readToken(req);
  const now = Date.now();
  const ok = token && db.prepare('UPDATE sessions SET seen = ? WHERE token = ? AND expires > ? AND seen > ?')
    .run(now, sha(token), now, now - IDLE).changes;
  if (!ok) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

module.exports = { login, logout, requireAdmin };
