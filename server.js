const express = require('express');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PUBLIC = path.join(__dirname, 'public');
const PROD = process.env.NODE_ENV === 'production';

// Read the page once; the file on disk is never modified.
const source = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');

// Allow only the inline scripts that are in the file right now.
const hashes = [...source.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(m => `'sha256-${crypto.createHash('sha256').update(m[1].replace(/\r\n?/g, '\n')).digest('base64')}'`);

const tag = '<script src="/music.js" defer></script>';
const page = source.includes('</body>') ? source.replace('</body>', () => tag + '</body>') : source + tag;

// Set TRUST_PROXY=1 only if exactly one proxy (Render, Nginx, etc.) is in front.
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY));

app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: false,
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", 'https://www.youtube.com', ...hashes],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ['https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'blob:'],
      mediaSrc: ["'self'", 'data:', 'blob:'],
      frameSrc: ['https://www.youtube.com'],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'none'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
      ...(PROD && { upgradeInsecureRequests: [] }),
    },
  },
  // YouTube refuses to play without a referrer.
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  strictTransportSecurity: PROD ? { maxAge: 31536000 } : false,
}));

app.use(rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: 'draft-7', legacyHeaders: false }));

app.use((req, res, next) => {
  if (req.method === 'GET' || req.method === 'HEAD') return next();
  res.set('Allow', 'GET, HEAD').sendStatus(405);
});

app.get(['/', '/index.html'], (req, res) => res.type('html').send(page));
app.get('/music.js', (req, res) => res.sendFile(path.join(__dirname, 'music.js')));
app.use(express.static(PUBLIC, { dotfiles: 'deny', index: false }));

app.use((req, res) => res.sendStatus(404));
app.use((err, req, res, next) => {
  console.error(err);
  res.sendStatus(err.status || 500);
});

const server = app.listen(process.env.PORT || 3000, () => console.log('Running on port', server.address().port));
server.requestTimeout = 15_000;
server.headersTimeout = 10_000;
