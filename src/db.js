const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const dir = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(path.join(dir, 'site.db'));
const fresh = !db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'posts'").get();

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY, title TEXT NOT NULL, slug TEXT NOT NULL UNIQUE, tags TEXT NOT NULL,
    excerpt TEXT NOT NULL, content TEXT NOT NULL, status TEXT NOT NULL, date TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY, name TEXT NOT NULL, role TEXT NOT NULL, rating INTEGER NOT NULL,
    msg TEXT NOT NULL, status TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY, title TEXT NOT NULL, "desc" TEXT NOT NULL, link TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY, name TEXT NOT NULL, contact TEXT NOT NULL, type TEXT NOT NULL,
    budget TEXT NOT NULL, message TEXT NOT NULL, date TEXT NOT NULL);
  -- A restart (for example after a password change) logs everyone out.
  DROP TABLE IF EXISTS sessions;
  CREATE TABLE sessions (token TEXT PRIMARY KEY, expires INTEGER NOT NULL, seen INTEGER NOT NULL);
`);

if (fresh) {
  const add = db.prepare('INSERT INTO projects (title, "desc", link) VALUES (?, ?, ?)');
  add.run('Nobilis Legal', 'A multi-page website for a law firm in Georgia, with its own custom admin panel for managing site content. Built with HTML, CSS and JavaScript, using Supabase for the data and Netlify for hosting.', 'https://nobilislegal.ge');
}

module.exports = db;
