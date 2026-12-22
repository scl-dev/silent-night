'use strict';
const VERSION = '__VERSION__';
const $ = s => document.querySelector(s), app = $('#app');
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const q = new URLSearchParams(location.search);
const AV = ['🎅', '🤶', '⛄', '🦌', '🧝', '🐧', '🎄', '🎁', '⭐', '🔔', '🕯️', '🧦', '🍪', '🦃', '🥧', '🍷', '🐑', '🫏', '🐈', '🐕', '🦉', '🦊', '🐻', '👑'];
const mem = { get() { try { return JSON.parse(localStorage.getItem('silent-night')) || {}; } catch { return {}; } }, set(o) { try { localStorage.setItem('silent-night', JSON.stringify(o)); } catch { } } };
let me = mem.get(), V = null, got = 0, screen = 'home', needPass = false, avatar = AV[Math.floor(Math.random() * AV.length)];
let tvCode = (q.get('tv') || '').toUpperCase(), tvKey, changed = Date.now();
const savedTv = () => { try { return JSON.parse(localStorage.getItem('silent-night-tv')) || {}; } catch { return {}; } };
if (tvCode && savedTv().room === tvCode) tvKey = savedTv().tv;
const isTV = /SMART-?TV|SmartHub|Tizen.*TV|Web0S|BRAVIA|GoogleTV|HbbTV|\bAFT/i.test(navigator.userAgent), wide = () => innerWidth >= 900;
let base = location.origin, sound = false, spokenSeq = null, open = {}, failing = 0;

async function api(body) {
  const r = await fetch('/api/game', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  let j; try { j = await r.json(); } catch { throw Object.assign(new Error('The game server didn’t answer. Check the connection.'), { net: true }); }
  if (!r.ok) throw Object.assign(new Error(j.error || 'Something went wrong.'), j);
  return j;
}
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 5000); }

// ---------- staying in step with the server ----------
let pollT, polling = false;
async function poll() {
  clearTimeout(pollT);
  if (polling) return;
  const room = tvCode || me.room;
  if (!room) return;
  polling = true;
  const moved = () => room !== (tvCode || me.room);
  try {
    const j = await api({ op: 'poll', room, token: tvCode ? undefined : me.token, tv: tvCode ? tvKey : undefined, v: V ? V.v : undefined });
    failing = 0;
    if (moved()) { /* switched games while this was on its way */ } else if (!j.same) { changed = Date.now(); take(j.view); }
  } catch (e) {
    if (moved()) { /* old game, ignore */ } else if (e.kicked || (e.message || '').startsWith("There's no game")) { if (!tvCode) leave(); toast(e.message); if (tvCode) { V = null; last = ''; app.innerHTML = `<div class="veil"><h1>No game here</h1><p>${esc(e.message)}</p><button class="go" data-do="open">Open a new game</button></div>`; polling = false; return; } }
    else if (++failing === 3) toast('Lost touch with the game. Still trying.');
  }
  polling = false;
  pollT = setTimeout(poll, tvCode && Date.now() - changed > 36e5 ? 30000 : document.hidden ? 8000 : V && V.phase === 'lobby' ? 2000 : V && V.phase === 'over' ? 5000 : 1500);
}
function take(v) {
  if (V && V.code === v.code && v.v < V.v) return; // an older reply arriving late
  V = v; got = Date.now(); render();
  if (spokenSeq !== v.seq) { const first = spokenSeq === null; spokenSeq = v.seq; if (!first || v.phase !== 'lobby') narrate(); }
}
async function send(op, extra) {
  try { const j = await api({ op, ...(tvCode ? { room: tvCode, tv: tvKey } : { room: me.room, token: me.token }), seq: V.seq, ...extra }); if (j.view) take(j.view); }
  catch (e) { toast(e.net || !e.message ? 'That didn’t go through. Try again.' : e.message); if (e.kicked && !tvCode) leave(); render(); }
}
// A TV or laptop opens its own empty game and shows the QR code. A refresh goes back to the same one.
async function openTv(fresh) {
  const o = savedTv(); let code = '', key;
  if (!fresh && o.room && o.tv && Date.now() - o.at < 6 * 36e5) { code = o.room; key = o.tv; }
  try { if (code) await api({ op: 'poll', room: code }); } catch { code = ''; }
  try {
    if (!code) { const j = await api({ op: 'open' }); code = j.room; key = j.tv; }
    try { localStorage.setItem('silent-night-tv', JSON.stringify({ room: code, tv: key, at: Date.now() })); } catch { }
    tvCode = code; tvKey = key; V = null; last = ''; spokenSeq = null; changed = Date.now(); history.replaceState(null, '', '/?tv=' + code); wake(); clearTimeout(pollT); poll();
  } catch (e) { toast(e.message); screen = 'home'; tvCode = ''; render(); }
}
function leave() { me = {}; mem.set(me); V = null; screen = 'home'; render(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) { poll(); wake(); } });
let lock; async function wake() { try { if (me.room || tvCode) lock = await navigator.wakeLock.request('screen'); } catch { } }

// ---------- voice and sound ----------
let bell, voiceless = false, queue = [];
// Plain sound files, because older TVs can't make sounds from code. One player, one file after another.
function play(files) {
  queue = files.slice();
  if (!bell) { bell = new Audio(); bell.addEventListener('ended', next); bell.addEventListener('error', next); }
  next();
}
function next() {
  const f = queue.shift(); if (!f) return;
  try { bell.src = f; const p = bell.play(); if (p && p.catch) p.catch(() => { }); } catch { }
}
// TVs have no voice of their own, so they use the recorded narrator. Phones and laptops say the names too.
const recorded = () => isTV || voiceless;
function tell(night, clips, words) {
  play([night ? '/night.mp3' : '/day.mp3'].concat(recorded() ? clips.map(c => `/voice/${c}.mp3`) : []));
  if (!recorded()) speak(words);
}
function speak(words) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  speechSynthesis.cancel();
  setTimeout(() => {
    const u = new SpeechSynthesisUtterance(words), vs = speechSynthesis.getVoices();
    u.lang = 'en-GB'; u.voice = vs.find(v => /en[-_]GB/i.test(v.lang) && /natural|premium|enhanced|google/i.test(v.name)) || vs.find(v => /en[-_]GB/i.test(v.lang)) || null;
    u.rate = .93; u.pitch = .85; speechSynthesis.speak(u);
  }, 900);
}
function narrate() {
  if (!sound || !V || V.phase === 'lobby') return;
  tell(isNight(V.phase), V.say || [], V.narr);
}
function soundOn() {
  const begin = () => { if (V && V.phase !== 'lobby') narrate(); else tell(true, ['test'], 'Good evening. Someone in this house is lying.'); };
  sound = true;
  try { speechSynthesis.speak(new SpeechSynthesisUtterance(' ')); } catch { }
  begin();
  if (!recorded()) setTimeout(() => { let n = 0; try { n = speechSynthesis.getVoices().length; } catch { } if (!n && sound) { voiceless = true; begin(); } }, 2500);
}

// ---------- pictures ----------
const WALLS = ['#a81e32', '#1d5c46', '#c98a3a', '#5a6fa8', '#7b4a6d', '#b9573a', '#3f7f86', '#8a6a4f'];
function house(p, i) {
  const h = [96, 118, 84, 108, 126, 90][(i * 5 + 2) % 6], top = 150 - h, gable = i % 3 !== 1, w = 64, x = 8, c = WALLS[(i * 3) % 8];
  const roof = gable ? `<path d="M${x - 6} ${top + 4}L40 ${top - 26}L${x + w + 6} ${top + 4}Z" fill="#2b3350"/><path d="M${x - 7} ${top + 3}L40 ${top - 28}L${x + w + 7} ${top + 3}L${x + w} ${top + 4}L40 ${top - 17}L${x} ${top + 4}Z" fill="#fff"/>`
    : `<path d="M${x - 4} ${top + 4}l8-20h${w - 8}l8 20z" fill="#2b3350"/><path d="M${x + 1} ${top - 9}l3-9q30-7 ${w - 8} 0l3 9q-8 5-15 0t-15 1-15 0-15-1z" fill="#fff"/>`;
  let wins = ''; const rows = h > 104 ? 2 : 1;
  for (let r = 0; r < rows; r++) for (const wx of [17, 47]) { const y = top + 14 + r * 32; wins += `<rect class="win" x="${wx}" y="${y}" width="16" height="20"/><path d="M${wx + 8} ${y}v20M${wx} ${y + 10}h16" stroke="#14213d" stroke-width="1.6"/><path class="board" d="M${wx - 2} ${y + 2}l20 15M${wx + 18} ${y + 2}l-20 15" stroke="#8d7a63" stroke-width="4"/>`; }
  return `<svg viewBox="0 -8 80 158" aria-hidden="true"><rect x="52" y="${top - 26}" width="9" height="24" fill="#2b3350"/><rect class="wall" x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}"/>${roof}${wins}<path d="M32 150v-22q8-9 16 0v22z" fill="#14213d"/><circle cx="40" cy="134" r="4.4" fill="none" stroke="#6fae84" stroke-width="2.4"/></svg>`;
}
const street = (ps, tv) => `<div class="street" ${tv ? '' : 'aria-hidden="true"'}>${ps.map((p, i) => `<div class="h ${p.alive ? '' : 'dark'}">${house(p, i)}${tv ? `<div class="nm">${p.avatar.replace(/[<>&"]/g, '')} ${esc(p.name)}</div><div class="rl">${esc(p.role || (p.alive ? '' : 'Out'))}</div>` : ''}</div>`).join('')}</div>`;
const demo = Array.from({ length: 6 }, () => ({ alive: true }));

// ---------- words ----------
const isNight = ph => ['lobby', 'reveal', 'night', 'letter'].includes(ph);
function heading(v) {
  const t = v.settings.mode === 'traitors';
  return { lobby: v.title, reveal: 'Your secret card', night: `Night ${v.round}`, letter: 'A letter', dawn: 'Morning', mission: 'The mission', missionresult: 'Mission over', day: t ? (v.final ? 'Final round table' : 'The round table') : 'Talk it over',
    vote: 'The vote', runoff: 'A tie', verdict: 'The verdict', hunter: 'One last shot', shot: 'One last shot', endvote: 'End it here?', over: v.winner === 'jester' ? 'The Jester wins' : v.winner === 'evil' ? `${v.names.evil} win` : { werewolf: 'The village wins', mafia: 'The town wins', traitors: 'The Faithful win' }[v.settings.mode] }[v.phase];
}
const nm = id => { const p = V.players.find(x => x.id === id); return p ? p.name : 'Nobody'; };
function voteList(v) {
  if (!v.votes || !v.votes.length) return '';
  const by = {}; v.votes.forEach(x => (by[x.to] = by[x.to] || []).push(nm(x.from)));
  return `<ul class="votes">${Object.entries(by).sort((a, b) => b[1].length - a[1].length).map(([k, f]) => `<li><b>${esc(nm(k))}: ${f.length}</b><span class="soft">${esc(f.join(', '))}</span></li>`).join('')}</ul>`;
}
const waiting = v => { if (v.phase === 'reveal') { const a = v.players.filter(p => p.done !== null); return `${a.filter(p => p.done).length} of ${a.length} have seen their card`; } const w = v.players.filter(p => p.done === false); return w.length && !['day', 'dawn', 'verdict', 'missionresult', 'shot'].includes(v.phase) ? 'Waiting for ' + (w.length > 5 ? w.length + ' people' : w.map(p => p.name).join(', ')) : ''; };
const readyCount = v => { const a = v.players.filter(p => p.done !== null); return ['day'].includes(v.phase) ? `${a.filter(p => p.done).length} of ${a.length} ready to vote` : ''; };
const timer = () => `<span class="time" data-time></span>`;
function drawTime() {
  const el = $('[data-time]'); if (!el || !V) return;
  if (V.paused) { el.textContent = 'Paused'; el.className = 'time'; return; }
  if (V.left == null) { el.textContent = ''; el.className = 'time'; return; }
  const s = Math.max(0, Math.ceil((V.left - (Date.now() - got)) / 1000));
  el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  el.className = 'time' + (s <= 10 ? ' low' : '');
}
setInterval(drawTime, 250);

// ---------- screens ----------
function home() {
  const code = q.get('g') || '';
  if (screen === 'home' && !code) return `<div class="phone"><main><div style="height:4vh"></div><h1 style="font-size:clamp(70px,23vw,120px)">Silent Night</h1>
    <p class="narr">Werewolves, Mafia and Traitors for the whole family. Someone in this house is lying.</p>
    <div class="stack">${wide() ? '<button class="go" data-do="open">Use this as the big screen</button><button class="plain" data-do="join">Join a game</button>' : '<button class="go" data-do="join">Join a game</button>'}<button class="plain" data-do="new">Start a new game</button>${wide() ? '' : '<button class="plain" data-do="tv">Show a game on this screen</button>'}</div><p class="ver soft">Version ${VERSION}</p></main>${street(demo)}</div>`;
  if (screen === 'tv') return `<div class="phone"><main><h1>Show on this screen</h1><p>For a TV or laptop everyone can see. It shows the story and reads it aloud. It never shows secrets.</p>
    <form data-form="tv"><label>Game code<input class="code" type="text" name="room" maxlength="4" autocomplete="off" autocapitalize="characters" required></label><button class="go">Show the game</button></form><button class="link" data-do="home">Back</button></main>${street(demo)}</div>`;
  const nw = screen === 'new';
  return `<div class="phone"><main><h1>${nw ? 'New game' : 'Join the game'}</h1>
    <form data-form="${nw ? 'create' : 'enter'}">
    ${nw ? '' : `<label>Game code<input class="code" type="text" name="room" maxlength="4" value="${esc(code)}" autocomplete="off" autocapitalize="characters" required></label>`}
    <label>Your name<input type="text" name="name" maxlength="14" autocomplete="off" required></label>
    <label>Choose a 4-digit PIN<input type="text" name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required></label>
    <p class="soft" style="margin-top:-8px">You'll need your name and PIN to get back in if you swap phones. Don't use your bank PIN.</p>
    <div role="group" aria-label="Pick a picture" class="avatars">${AV.map(a => `<button type="button" data-av="${a}" aria-pressed="${a === avatar}">${a}</button>`).join('')}</div>
    ${nw && needPass ? '<label>Family password<input type="password" name="password" required></label>' : ''}
    <button class="go">${nw ? 'Create the game' : 'Join'}</button></form>
    <button class="link" data-do="home">Back</button></main>${street(demo)}</div>`;
}
const sw = (k, t, s) => `<div class="set"><span>${t}<small>${s}</small></span><button class="sw" role="switch" aria-checked="${!!V.settings[k]}" aria-label="${esc(t)}" data-set="${k}"></button></div>`;
const stepper = (k, label, sub, text) => `<div class="set"><span>${label}<small>${sub}</small></span><span class="step"><button data-step="${k}" data-by="-1" aria-label="Less">−</button><b>${text}</b><button data-step="${k}" data-by="1" aria-label="More">+</button></span></div>`;
const PACES = ['brisk', 'normal', 'relaxed', 'none'];
const RULES = {
  werewolf: 'Each night the Werewolves pick a victim. Each day everyone votes someone out. The village wins by getting rid of every Werewolf.',
  mafia: 'The same game in sharper suits. The Mafia strike at night, and the town votes by day.',
  traitors: 'Traitors murder by night. By day there’s a quiz mission for coins and a secret shield, then the round table. If any Traitor reaches the end, the Traitors win.'
};
function lobby(v) {
  const st = v.settings, h = v.me.host, n = v.players.length, t = st.mode === 'traitors';
  return `<h1>${h ? 'Your game' : 'You’re in'}</h1>
  <p class="narr">Join at <b>${esc(base.replace(/^https?:\/\//, ''))}</b> with the code <b style="letter-spacing:.12em">${v.code}</b></p>
  ${h ? `<div class="stack"><button class="plain" data-do="share">Send the link</button>${wide() ? `<a class="plain" href="/?tv=${v.code}" target="_blank" rel="noopener">Open the big screen</a>` : ''}</div>
  ${v.hasTv ? '' : `<p class="soft">To show this game on a TV or laptop, open the same address there. If it shows a different code, choose <b>Show a different game</b> and enter ${v.code}.</p>`}
  <h2>Which game?</h2><div class="modes">${GAMES.map(([k, l]) => `<button data-mode="${k}" aria-pressed="${st.mode === k}">${l}</button>`).join('')}</div>` : `<h2>${v.title}</h2>`}
  <p>${RULES[st.mode]}</p>
  ${h ? `<details data-keep="set"><summary>Game settings</summary>
    ${stepper('evil', v.names.evil, `${v.suggested} suggested for ${Math.max(4, n)} players`, st.evil || 'Auto')}
    ${t ? '' : sw('seer', v.names.seer, 'Checks one person each night') + sw('doctor', v.names.doctor, 'Protects one person each night') + sw('hunter', v.names.hunter, 'Takes someone down with them') + sw('jester', 'Jester', 'Wins by getting voted out')}
    ${stepper('talk', 'Talking time', 'You can all skip ahead when ready', st.talk + ' min')}
    ${stepper('pace', 'Other timers', 'Voting, night and so on', { brisk: 'Brisk', normal: 'Normal', relaxed: 'Relaxed', none: 'Off' }[st.pace])}
    ${sw('gentle', 'Peaceful first night', 'Nobody is out before they’ve played')}
    ${sw('reveal', 'Reveal identities', 'Show who someone was when they go')}
    ${sw('ghosts', 'Let the dead see everything', 'Turn off if they can’t keep a secret')}
  </details>` : ''}
  <h2>${n} ${n === 1 ? 'player' : 'players'}</h2>
  <ul class="people">${v.players.map(p => `<li><i>${esc(p.avatar)}</i>${esc(p.name)}<span class="end">${p.id === v.hostId ? 'Host' : h ? `<button class="link" data-mk="${p.id}">Make host</button> &nbsp; <button class="link" data-kick="${p.id}">Remove</button>` : ''}</span></li>`).join('')}</ul>
  ${h ? `<button class="go" data-host="start" ${n < 4 ? 'disabled' : ''}>${n < 4 ? `Need ${4 - n} more to start` : 'Start the game'}</button>` : `<p class="note">Waiting for ${esc(nm(v.hostId))} to start${v.hasTv ? ', or anyone can press Start on the big screen' : ''}.</p>`}`;
}
function card(v) {
  const c = v.me.card; if (!c) return '';
  return `<button class="card" data-card aria-label="Your secret card. Press and hold to look."><span class="back">Hold to see your card</span>
  <span class="face ${c.evil ? 'evil' : ''}" style="flex-direction:column"><span class="big" style="display:block">${esc(c.role)}</span><p>${esc(c.blurb)}</p>
  ${c.mates.length ? `<p><b>With you:</b> ${esc(c.mates.join(', '))}</p>` : ''}${c.shield ? '<p><b>You hold the shield. You can’t be murdered tonight.</b></p>' : ''}
  ${c.notes.length ? `<ul>${c.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</span></button>`;
}
function promptUI(v) {
  const p = v.me.prompt; if (!p) return '';
  if (p.kind === 'ready') return `<button class="go" data-ready ${p.picked ? 'disabled' : ''}>${p.picked ? 'Waiting for the others' : p.label}</button>`;
  const head = p.title && p.title !== heading(v) ? `<h2>${esc(p.title)}</h2>` : '';
  if (p.kind === 'choice') return `${head}<p>${esc(p.text)}</p><div class="stack">${p.options.map(([k, l]) => `<button class="pick" data-choice="${k}" aria-pressed="${p.picked === k}"><span>${l}</span></button>`).join('')}</div>`;
  if (p.kind === 'quiz') {
    if (p.n >= p.qs.length) return `<p class="note">All five answered. Waiting for the others.</p>`;
    const x = p.qs[p.n]; return `<p class="soft">Question ${p.n + 1} of ${p.qs.length}</p><h2 style="line-height:1.05">${esc(x.q)}</h2><div class="stack">${x.opts.map((o, i) => `<button class="pick" data-ans="${i}"><span>${esc(o)}</span></button>`).join('')}</div>`;
  }
  const rec = p.sw ? `<div class="set"><span>${esc(p.sw.t)}<small>${esc(p.sw.s)}</small></span><button class="sw" role="switch" aria-label="${esc(p.sw.t)}" aria-checked="${!!recruitOn}" data-recruit></button></div>` : '';
  return `${head}${p.text ? `<p class="${p.night ? 'ask' : ''}">${esc(p.text)}</p>` : ''}
  <div class="picks">${(p.show || p.targets).map(id => { const x = v.players.find(y => y.id === id); return `<button class="pick" data-pick="${id}" aria-pressed="${p.picked === id}"><i>${esc(x.avatar)}</i><span>${esc(x.name)}</span></button>`; }).join('')}
  ${p.none ? `<button class="pick" data-pick="none" aria-pressed="${p.picked === 'none'}"><span>${p.none}</span></button>` : ''}</div>
  ${p.night ? `<p class="soft status">${esc(p.status)}</p>${rec}` : p.picked ? '<p class="soft">Chosen. You can change your mind until everyone is done.</p>' : ''}`;
}
let recruitOn = false, recSeq = null;
function hostUI(v) {
  const over = v.phase === 'over', out = [];
  if (v.me.host) out.push(over || v.phase === 'lobby' ? '' : `<details data-keep="host"><summary>Host controls</summary>
    <div class="row"><button class="plain" data-host="pause">${v.paused ? 'Resume' : 'Pause'}</button>${v.left != null ? '<button class="plain" data-host="more">Add a minute</button>' : ''}<button class="plain" data-host="skip">Move on</button></div>
    <p class="soft">Move on skips anyone who hasn’t chosen.</p>
    <ul class="people">${v.players.filter(p => p.id !== v.me.id).map(p => `<li>${esc(p.name)}<span class="end">${p.alive ? `<button class="link" data-kick="${p.id}">Remove</button> &nbsp; ` : ''}<button class="link" data-mk="${p.id}">Make host</button></span></li>`).join('')}</ul>
    <button class="plain" data-host="lobby">Abandon this game</button></details>`);
  out.push(`<details data-keep="menu"><summary>This phone</summary><div class="row"><button class="plain" data-do="sound">${sound ? 'Stop reading aloud' : 'Read the story aloud'}</button><button class="plain" data-do="leave">Switch player</button></div><p class="soft">Sharing a phone? Switch player, then log in with the next person’s name and PIN.</p>${v.phase === 'lobby' ? '' : '<button class="plain" data-do="other">Join a different game</button>'}</details>`);
  return out.join('');
}
function phone(v) {
  const me_ = v.players.find(p => p.id === v.me.id), over = v.phase === 'over';
  const body = v.phase === 'lobby' ? lobby(v) : `<h1>${esc(heading(v))}</h1><p class="narr">${esc(v.narr)}</p>
    ${!me_.alive && !over ? `<p class="note">You’re out${v.me.ghost ? ', so you can see everyone’s identity below. Not a word.' : '. Not a word to the living.'}</p>` : ''}
    ${over ? '' : card(v)}${promptUI(v)}
    ${v.paused ? '<p class="note">The host has paused the game.</p>' : ''}
    ${v.quiz ? `<ul class="votes">${v.quiz.map(x => `<li><span>${esc(x.q)}</span><b>${esc(x.a)}</b><span class="soft">${x.right} of ${x.of} got it</span></li>`).join('')}</ul>` : ''}
    ${voteList(v)}
    <p class="soft">${esc(waiting(v) || readyCount(v))}</p>
    ${over ? (v.me.host ? '<button class="go" data-host="lobby">Play again</button>' : `<p class="soft">${v.hasTv ? 'Press Play again on the big screen for another game.' : 'The host can start another game.'}</p>`) + (v.awards.length ? `<ul class="votes">${v.awards.map(a => `<li><b>${a[0]}: ${esc(a[1])}</b><span class="soft">${a[2]}</span></li>`).join('')}</ul>` : '') : ''}
    <ul class="people">${v.players.map(p => `<li><i>${esc(p.avatar)}</i><span class="${p.alive ? '' : 'out'}">${esc(p.name)}</span><span class="end">${esc(p.role || (p.alive ? '' : 'Out'))}</span></li>`).join('')}</ul>`;
  return `<div class="phone"><header>${v.phase === 'lobby' ? `<span class="ver soft">Version ${VERSION}</span><button class="link" data-do="other">Join a different game</button>` : `<span>${esc(me_.avatar + ' ' + me_.name)}</span>`}<span${v.phase === 'lobby' ? ' hidden' : ''}>${v.settings.mode === 'traitors' && v.pot ? v.pot + ' coins &nbsp; ' : ''}${timer()}</span></header><main>${body}${hostUI(v)}<p class="ver soft">Silent Night version ${VERSION}</p></main>${street(v.players)}</div>`;
}
let qrFor = '', qrSvg = '';
function qr(url) { if (qrFor !== url) { const c = qrcode(0, 'M'); c.addData(url); c.make(); qrSvg = c.createSvgTag({ scalable: true, margin: 0 }); qrFor = url; } return qrSvg; }
let tvReady = false;
const GAMES = [['werewolf', 'Werewolves'], ['mafia', 'Mafia'], ['traitors', 'Traitors']];
function tvLine(v) {
  const n = v.players.length, st = v.settings;
  if (!n) return 'The first person to join is the host.';
  const host = `${esc(nm(v.hostId))} is the host.${v.tv && n > 1 ? ' <button class="link" data-nexthost>Change host</button>' : ''}`;
  if (n < 4) return `${n} here so far. You need at least 4. ${host}`;
  const evil = st.evil || v.suggested, extra = st.mode === 'traitors' ? [] : ['seer', 'doctor', 'hunter', 'jester'].filter(k => st[k]).map(k => v.names[k]);
  return `${n} players: ${[evil + ' ' + (evil === 1 ? { werewolf: 'Werewolf', mafia: 'Mafioso', traitors: 'Traitor' }[st.mode] : v.names.evil)].concat(extra).join(', ')}. ${host}`;
}
function tv(v) {
  const lob = v.phase === 'lobby', link = `${base}/?g=${v.code}`;
  const main = lob ? `<div class="lob"><h1>${v.players.length && !v.tv ? esc(v.title) : 'Join the game'}</h1><p class="narr">Scan with your phone, or go to<br><b>${esc(base.replace(/^https?:\/\//, ''))}</b> and enter</p><p class="code4">${v.code}</p>${v.tv ? `<div class="tvgo"><div class="modes">${GAMES.map(([k, l]) => `<button data-mode="${k}" aria-pressed="${v.settings.mode === k}">${l}</button>`).join('')}</div><button class="go" data-host="start" ${v.players.length < 4 ? 'disabled' : ''}>${v.players.length < 4 ? `Need ${4 - v.players.length} more` : 'Start'}</button></div>` : ''}
    <p class="wait">${tvLine(v)} <button class="link" data-do="other">Show a different game</button></p></div><div class="join"><div class="qr">${qr(link)}</div></div>`
    : `<div><h1>${esc(heading(v))}</h1><p class="narr">${esc(v.narr)}</p><p class="wait">${esc(waiting(v) || readyCount(v))}</p>${v.tv && v.phase === 'over' ? '<button class="go again" data-host="lobby">Play again</button>' : ''}</div>${voteList(v)}${v.quiz ? `<ul class="votes">${v.quiz.map(x => `<li><span class="soft">${esc(x.q)}</span><b>${esc(x.a)}</b></li>`).join('')}</ul>` : ''}${v.awards && v.awards.length ? `<ul class="votes">${v.awards.map(a => `<li><b>${a[0]}: ${esc(a[1])}</b><span class="soft">${a[2]}</span></li>`).join('')}</ul>` : ''}`;
  return `<div class="tv ${v.players.length > 12 ? 'crowd' : ''}"><header><span>${lob ? 'Silent Night' : `Game ${v.code}${v.settings.mode === 'traitors' ? ` &nbsp; Pot: ${v.pot} coins` : ''}`}</span><span class="right">${tvReady && !lob ? '' : `<button class="plain" data-do="tvstart">${tvReady ? 'Test sound' : 'Turn on sound'}</button>`}${v.tv && !lob && v.phase !== 'over' ? `<button class="plain" data-host="pause">${v.paused ? 'Resume' : 'Pause'}</button>` : ''}${timer()}</span></header><main>${main}</main>${street(v.players, true)}<p class="ver tvver">Version ${VERSION}</p></div>`;
}

let last = '';
function render() {
  document.body.className = !V || isNight(V.phase) ? 'night' : 'day';
  const theme = $('meta[name=theme-color]'); theme.content = document.body.className === 'day' ? '#cddfeb' : '#14213d';
  if (V && recSeq !== V.seq) { recSeq = V.seq; recruitOn = false; }
  const html = V ? (tvCode ? tv(V) : phone(V)) : tvCode ? '' : home();
  if (html === last) return drawTime();
  const newPage = !last || (V && render.seq !== V.seq), peek = $('.card.open'), f = document.activeElement, fk = f && f !== document.body && Array.from(f.attributes).find(a => a.name.startsWith('data-') && a.name !== 'data-card');
  const y = scrollY;
  last = html; render.seq = V && V.seq;
  app.innerHTML = html;
  app.querySelectorAll('details[data-keep]').forEach(d => { d.open = !!open[d.dataset.keep]; d.addEventListener('toggle', () => { open[d.dataset.keep] = d.open; }); });
  if (peek && !newPage && $('.card')) $('.card').classList.add('open');
  if (fk && !newPage) { const e = [...app.querySelectorAll(`[${fk.name}]`)].find(e => e.getAttribute(fk.name) === fk.value && (!f.dataset.by || f.dataset.by === e.dataset.by)); if (e) e.focus({ preventScroll: true }); }
  scrollTo(0, newPage ? 0 : y);
  drawTime();
}

// ---------- taps ----------
app.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, d = Array.from(f.elements).reduce((o, x) => { if (x.name) o[x.name] = x.value; return o; }, {}), kind = f.dataset.form, btn = f.querySelector('.go');
  if (kind === 'tv') { location.href = '/?tv=' + encodeURIComponent(d.room.toUpperCase()); return; }
  btn.disabled = true;
  try {
    const j = await api({ op: kind, ...d, avatar });
    me = { room: j.room, token: j.token }; mem.set(me); V = null; spokenSeq = null;
    history.replaceState(null, '', '/'); q.delete('g'); wake(); clearTimeout(pollT); poll();
  } catch (err) {
    btn.disabled = false; toast(err.message);
    if (err.needPassword && !needPass) { needPass = true; const l = document.createElement('label'); l.innerHTML = 'Family password<input type="password" name="password" required>'; btn.parentNode.insertBefore(l, btn); l.lastChild.focus(); }
  }
});
app.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.av) { avatar = d.av; app.querySelectorAll('[data-av]').forEach(x => x.setAttribute('aria-pressed', x.dataset.av === avatar)); return; }
  if (d.pick && V.me.prompt.night && !V.me.prompt.targets.includes(d.pick)) { const a = $('.ask'); if (a) a.textContent = 'Pick someone else.'; last = ''; return; }
  if (d.pick) { b.setAttribute('aria-pressed', 'true'); return send('act', { target: d.pick, recruit: recruitOn }); }
  if (d.choice) return send('act', { choice: d.choice });
  if ('ready' in d) { b.disabled = true; return send('act', {}); }
  if (d.ans) { app.querySelectorAll('[data-ans]').forEach(x => { x.disabled = true; }); b.setAttribute('aria-pressed', 'true'); last = ''; return send('act', { q: V.me.prompt.n, a: +d.ans }); }
  if ('recruit' in d) { recruitOn = !recruitOn; const t = V.me.prompt.picked; return t ? send('act', { target: t, recruit: recruitOn }).then(render) : render(); }
  if (d.mode) return send('host', { do: 'settings', set: { mode: d.mode } });
  if (d.set) return send('host', { do: 'settings', set: { [d.set]: !V.settings[d.set] } });
  if (d.step) {
    const by = +d.by, s = V.settings;
    const val = d.step === 'pace' ? PACES[Math.min(3, Math.max(0, PACES.indexOf(s.pace) + by))] : d.step === 'talk' ? Math.min(15, Math.max(1, s.talk + by)) : Math.min(8, Math.max(0, s.evil + by));
    return send('host', { do: 'settings', set: { [d.step]: val } });
  }
  if ('nexthost' in d) { const ps = V.players, i = ps.findIndex(p => p.id === V.hostId); return send('host', { do: 'sethost', id: ps[(i + 1) % ps.length].id }); }
  if (d.kick) { if (confirm(`Remove ${nm(d.kick)} from the game?`)) send('host', { do: 'remove', id: d.kick }); return; }
  if (d.mk) { if (confirm(`Make ${nm(d.mk)} the host?`)) send('host', { do: 'sethost', id: d.mk }); return; }
  if (d.host) { if (d.host === 'lobby' && V.phase !== 'over' && !confirm('Abandon this game and go back to the start?')) return; return send('host', { do: d.host }); }
  switch (d.do) {
    case 'join': case 'new': case 'tv': screen = d.do; render(); break;
    case 'home': screen = 'home'; q.delete('g'); history.replaceState(null, '', '/'); render(); break;
    case 'leave': if (confirm('Log out on this phone? You can log back in with your name and PIN.')) { const c = me.room; me = {}; mem.set(me); V = null; q.set('g', c); screen = 'join'; render(); } break;
    case 'sound': if (sound) { sound = false; queue = []; if (bell) bell.pause(); try { speechSynthesis.cancel(); } catch { } } else soundOn(); render(); break;
    case 'share': { const url = `${base}/?g=${V.code}`; if (navigator.share) navigator.share({ title: 'Silent Night', text: 'Join the game', url }).catch(() => { }); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied.'), () => toast(url)); else toast(url); break; }
    case 'open': openTv(b.closest('.veil')); break;
    case 'other':
      if (!tvCode) {
        if (!confirm(V.phase === 'lobby' ? 'Leave this game and join a different one?' : 'Join a different game? You can come back to this one with your name and PIN.')) return;
        api({ op: 'leave', room: me.room, token: me.token }).catch(() => { });
        clearTimeout(pollT); me = {}; mem.set(me); V = null; q.delete('g'); screen = 'join'; render(); break;
      }
      clearTimeout(pollT); tvCode = ''; V = null; screen = 'tv'; history.replaceState(null, '', '/'); render(); break;
    case 'tvstart': tvReady = true; wake(); soundOn(); try { document.documentElement.requestFullscreen().catch(() => { }); } catch { } last = ''; render(); break;
  }
});
// The secret card shows only while a finger (or key) is on it.
const cover = () => { const c = $('.card.open'); if (c) c.classList.remove('open'); };
app.addEventListener(window.PointerEvent ? 'pointerdown' : 'ontouchstart' in window ? 'touchstart' : 'mousedown', e => { const c = e.target.closest('.card'); if (c) c.classList.add('open'); });
['pointerup', 'pointercancel', 'touchend', 'touchcancel', 'mouseup', 'blur'].forEach(n => window.addEventListener(n, cover));
app.addEventListener('contextmenu', e => { if (e.target.closest('.card')) e.preventDefault(); });
app.addEventListener('keydown', e => { if (e.target.closest('.card') && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); e.target.closest('.card').classList.add('open'); } });
window.addEventListener('keyup', cover);

(async () => {
  if (q.get('g')) { const g = q.get('g').toUpperCase(); if (me.room !== g) { me = {}; } screen = 'join'; }
  // Games this screen opened before 1.9 have no TV buttons, so start a new one.
  const outdated = tvCode && savedTv().room === tvCode && !savedTv().tv;
  if (outdated || (isTV && !tvCode && !q.get('g') && !me.room)) { tvCode = ''; await openTv(); } else render();
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) try { const j = await (await fetch('/api/lan')).json(); if (j.url) base = j.url; } catch { }
  poll(); wake();
})();
