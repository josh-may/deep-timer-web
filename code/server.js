import http from 'node:http';
import { readFile } from 'node:fs/promises';
const port = Number(process.env.PORT || 5173);
const host = process.env.HOST || '127.0.0.1';
const files = { '/': ['index.html', 'text/html'], '/style.css': ['style.css', 'text/css'], '/app.js': ['app.js', 'text/javascript'], '/time.js': ['time.js', 'text/javascript'] };
http.createServer(async (req, res) => {
  let pathname;
  try { pathname = new URL(req.url, 'http://localhost').pathname; }
  catch { res.writeHead(400); res.end('Invalid URL'); return; }
  const file = Object.hasOwn(files, pathname) ? files[pathname] : null;
  if (!file) { res.writeHead(404); res.end('Not found'); return; }
  try {
    const body = await readFile(new URL(file[0], import.meta.url));
    res.writeHead(200, { 'Content-Type': `${file[1]}; charset=utf-8` });
    res.end(body);
  } catch {
    if (!res.headersSent) res.writeHead(500);
    res.end('Unable to load file');
  }
}).listen(port, host, () => console.log(`Timer ready at http://${host}:${port}`));
