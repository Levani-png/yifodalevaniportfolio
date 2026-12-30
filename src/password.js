const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);
const N = 2 ** 17, r = 8, p = 1, LENGTH = 64;
const OPTIONS = { N, r, p, maxmem: 256 * 1024 * 1024 };

// Format: scrypt:<salt hex>:<hash hex>
async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(password, salt, LENGTH, OPTIONS);
  return `scrypt:${salt.toString('hex')}:${hash.toString('hex')}`;
}

function parseHash(stored) {
  const m = /^scrypt:([a-f0-9]{32}):([a-f0-9]{128})$/.exec(stored || '');
  return m && { salt: Buffer.from(m[1], 'hex'), hash: Buffer.from(m[2], 'hex') };
}

async function verifyPassword(password, { salt, hash }) {
  return crypto.timingSafeEqual(await scrypt(password, salt, LENGTH, OPTIONS), hash);
}

module.exports = { hashPassword, parseHash, verifyPassword };
