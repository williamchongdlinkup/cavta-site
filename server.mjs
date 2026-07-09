// Minimal zero-dependency static server for the built `dist/` — for Railway.
// Binds 0.0.0.0:$PORT and serves pretty-URL directories (Astro `format:'directory'`).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = join(fileURLToPath(new URL('.', import.meta.url)), 'dist');
const PORT = process.env.PORT || 4321;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.wasm': 'application/wasm',
};

async function resolveFile(urlPath) {
  let p = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  let full = join(DIST, p);
  try {
    const s = await stat(full);
    if (s.isDirectory()) full = join(full, 'index.html');
  } catch {
    // try directory-style pretty URL: /foo -> /foo/index.html
    full = join(DIST, p, 'index.html');
  }
  return full;
}

const server = createServer(async (req, res) => {
  try {
    let full = await resolveFile(req.url || '/');
    let body;
    try {
      body = await readFile(full);
    } catch {
      full = join(DIST, '404.html');
      try { body = await readFile(full); res.statusCode = 404; }
      catch { res.statusCode = 404; res.end('Not found'); return; }
    }
    const type = MIME[extname(full).toLowerCase()] || 'application/octet-stream';
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.end(body);
  } catch (err) {
    res.statusCode = 500;
    res.end('Server error');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`CAVTA static server on 0.0.0.0:${PORT}`);
});
