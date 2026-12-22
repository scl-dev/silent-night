// Runs the game on this computer: node laptop.js
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
if (!process.env.GAME_FILE) process.env.GAME_FILE = path.join(os.tmpdir(), 'silent-night-games.json');
const handle = require('./lib/handler');
const PORT = +process.env.PORT || 3000, ROOT = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const addresses = () => Object.values(os.networkInterfaces()).flat().filter(a => a.family === 'IPv4' && !a.internal).map(a => a.address)
  .sort((a, b) => (b.startsWith('192.168.') - a.startsWith('192.168.')));

http.createServer((req, res) => {
  const send = (st, type, data) => { res.writeHead(st, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(data); };
  const p = req.url.split('?')[0];
  if (p === '/api/lan') return send(200, 'application/json', JSON.stringify({ url: addresses()[0] ? `http://${addresses()[0]}:${PORT}` : null }));
  if (p === '/api/game') {
    if (req.method !== 'POST') return send(405, 'application/json', '{}');
    let raw = '';
    req.on('data', d => { raw += d; if (raw.length > 1e5) req.destroy(); });
    req.on('end', async () => { let b; try { b = JSON.parse(raw); } catch { b = {}; } const r = await handle(b); send(r.status, 'application/json', JSON.stringify(r.json)); });
    return;
  }
  let f; try { f = path.normalize(path.join(ROOT, p === '/' ? 'index.html' : decodeURIComponent(p))); } catch { return send(400, 'text/plain', 'Bad address'); }
  if (!f.startsWith(ROOT + path.sep)) return send(403, 'text/plain', 'No');
  fs.readFile(f, (e, d) => e ? send(404, 'text/plain', 'Not found') : send(200, TYPES[path.extname(f)] || 'application/octet-stream', d));
}).listen(PORT, () => {
  console.log('\n  Silent Night is running.\n\n  On this laptop:            http://localhost:' + PORT);
  addresses().forEach(a => console.log('  On phones (same wifi):     http://' + a + ':' + PORT));
  console.log('\n  Keep this window open while you play. Press Ctrl+C to stop.\n');
});
