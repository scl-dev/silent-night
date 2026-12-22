'use strict';
const crypto = require('crypto');
const E = require('./engine');
const store = require('./store');

const bad = (error, status = 400) => ({ status, json: { error } });
const same = (a, b) => { const h = x => crypto.createHash('sha256').update(String(x)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };

// Load, change, save. If someone else saved in between, start again from their version.
async function change(code, fn) {
  for (let i = 0; i < 25; i++) {
    const s = await store.get(code);
    if (!s) return null;
    const before = s.v;
    const r = fn(s);
    s.v = before + 1;
    if (await store.put(s, before)) return { s, r };
    await new Promise(r => setTimeout(r, 10 + Math.random() * 40 * (i + 1)));
  }
  throw new Error('busy');
}

module.exports = async function handle(b) {
  if (!store) return bad("The game storage isn't connected yet. In Vercel, open this project, go to Storage, add Upstash for Redis, connect it to this project, then redeploy.", 503);
  b = b && typeof b === 'object' ? b : {};
  const now = Date.now(), code = String(b.room || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  try {
    const fp = process.env.FAMILY_PASSWORD;
    if (b.op === 'open') { // a TV opens an empty game; the first person to join becomes host
      for (let i = 0; i < 10; i++) {
        const s = E.create(E.newCode()); s.v = 1; s.tvToken = crypto.randomBytes(18).toString('hex');
        if (await store.put(s, 0)) return { status: 200, json: { room: s.code, tv: s.tvToken } };
      }
      throw new Error('no free code');
    }
    if (b.op === 'create') {
      if (fp && !b.password) return { status: 401, json: { error: 'Enter the family password to start a new game.', needPassword: true } };
      if (fp && !same(fp, b.password)) return { status: 401, json: { error: "That isn't the family password.", needPassword: true } };
      for (let i = 0; i < 10; i++) {
        const s = E.create(E.newCode());
        const r = E.enter(s, b, now); s.v = 1;
        if (await store.put(s, 0)) return { status: 200, json: { room: s.code, token: r.token } };
      }
      throw new Error('no free code');
    }
    if (code.length !== 4) return bad('The game code is 4 letters. It’s on the big screen or the host’s phone.');
    const gone = bad(`There's no game with the code ${code}. Check it and try again.`, 404);
    if (b.op === 'enter') {
      const out = await change(code, s => {
        if (fp && !s.players.length && !(b.password && same(fp, b.password))) return { needPassword: true };
        return E.enter(s, b, now);
      });
      if (!out) return gone;
      if (out.r.needPassword) return { status: 401, json: { error: b.password ? "That isn't the family password." : 'You’re first in, so you’ll be the host. Enter the family password to start.', needPassword: true } };
      return out.r.error ? bad(out.r.error, 403) : { status: 200, json: { room: code, token: out.r.token } };
    }
    const who = s => b.token ? s.players.find(p => p.token === b.token) : null;
    const isTv = s => !b.token && !!s.tvToken && typeof b.tv === 'string' && same(s.tvToken, b.tv);
    let s, out;
    if (b.op === 'poll') {
      s = await store.get(code);
      if (!s) return gone;
      if (s.deadline && !s.paused && now >= s.deadline) { out = await change(code, x => E.tick(x, now)); s = out.s; }
    } else if (b.op === 'act' || b.op === 'host') {
      out = await change(code, x => { const p = who(x) || null; if (!p && !(b.op === 'host' && isTv(x))) { const e = new Error('gone'); e.kicked = true; throw e; } E.tick(x, now); E[b.op](x, p, b, now); });
      if (!out) return gone;
      s = out.s;
    } else if (b.op === 'leave') {
      await change(code, x => { const p = who(x); if (p) E.leave(x, p); });
      return { status: 200, json: { left: true } };
    } else return bad('Unknown request.');
    const p = who(s);
    if (b.token && !p) return { status: 401, json: { error: 'You are no longer in this game.', kicked: true } };
    if (b.op === 'poll' && b.v === s.v) return { status: 200, json: { same: true } };
    const view = E.view(s, p, now);
    if (isTv(s)) view.tv = true;
    return { status: 200, json: { view } };
  } catch (e) {
    if (e.user) return bad(e.message);
    if (e.kicked) return { status: 401, json: { error: 'You are no longer in this game.', kicked: true } };
    console.error(e);
    return bad('Something went wrong saving that. Try again.', 500);
  }
};
