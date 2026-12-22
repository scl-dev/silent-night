'use strict';
// Where games are kept. On Vercel: a Redis database. On a laptop: memory plus a small file.
const fs = require('fs');
const env = process.env;
const URL_ = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL;
const TOKEN = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN;
const TTL = 60 * 60 * 48;

async function redis(cmd) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (j.error) throw new Error('Redis: ' + j.error);
  return j.result;
}
// Save only if nobody else saved first, so simultaneous taps are never lost.
const CAS = "if (redis.call('HGET',KEYS[1],'v') or '0')==ARGV[1] then redis.call('HSET',KEYS[1],'v',ARGV[2],'d',ARGV[3]) redis.call('EXPIRE',KEYS[1],ARGV[4]) return 1 end return 0";
const remote = {
  async get(code) { const d = await redis(['HGET', 'sn:' + code, 'd']); return d ? JSON.parse(d) : null; },
  async put(s, oldV) { return (await redis(['EVAL', CAS, '1', 'sn:' + s.code, String(oldV), String(s.v), JSON.stringify(s), String(TTL)])) === 1; }
};

const file = env.GAME_FILE || '';
let mem = {};
if (file) try { mem = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* first run */ }
let timer;
const local = {
  async get(code) { return mem[code] ? JSON.parse(mem[code]) : null; },
  async put(s, oldV) {
    const cur = mem[s.code] ? JSON.parse(mem[s.code]).v : 0;
    if (cur !== oldV) return false;
    mem[s.code] = JSON.stringify(s);
    if (file && !timer) timer = setTimeout(() => { timer = null; fs.writeFile(file, JSON.stringify(mem), () => {}); }, 500);
    return true;
  }
};
module.exports = URL_ && TOKEN ? remote : env.VERCEL ? null : local;
