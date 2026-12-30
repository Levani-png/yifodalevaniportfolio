const fail = (message, status = 400) => Object.assign(new Error(message), { status, expose: true });

function text(body, key, max, { required = false } = {}) {
  const v = body?.[key] ?? '';
  if (typeof v !== 'string') throw fail(`${key} must be text`);
  const s = v.trim();
  // Reject control characters (tab and line breaks stay allowed).
  if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(s)) throw fail(`${key} contains invalid characters`);
  if (required && !s) throw fail(`${key} is required`);
  if (s.length > max) throw fail(`${key} is too long (max ${max})`);
  return s;
}

function oneOf(value, list, key) {
  if (!list.includes(value)) throw fail(`${key} must be one of: ${list.join(', ')}`);
  return value;
}

module.exports = { fail, text, oneOf };
