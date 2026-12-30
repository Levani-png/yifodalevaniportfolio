const express = require('express');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const path = require('path');
const api = require('./src/api');

const app = express();
const PUBLIC = path.join(__dirname, 'public');
const PROD = process.env.NODE_ENV === 'production';

// Set TRUST_PROXY=1 only if exactly one proxy (Render, Nginx, etc.) is in front.
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY));
app.disable('x-powered-by');

app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: false,
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ['https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'blob:'],
      mediaSrc: ["'self'", 'data:', 'blob:'],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      baseUri: ["'none'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
      ...(PROD && { upgradeInsecureRequests: [] }),
    },
  },
  strictTransportSecurity: PROD ? { maxAge: 31536000 } : false,
}));

app.use((req, res, next) => {
  res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  next();
});

app.use('/api', api);

app.use(rateLimit({ windowMs: 60_000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false }));
app.get('/music.js', (req, res) => res.sendFile(path.join(__dirname, 'music.js')));
app.use(express.static(PUBLIC, { dotfiles: 'deny' }));

app.use((req, res) => res.sendStatus(404));
app.use((err, req, res, next) => {
  console.error(err);
  res.sendStatus(err.status || 500);
});

const server = app.listen(process.env.PORT || 3000, () => console.log('Running on port', server.address().port));
server.requestTimeout = 15_000;
server.headersTimeout = 10_000;

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 5000).unref();
  });
}
