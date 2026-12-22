'use strict';
// The game itself: no network or storage code here, just rules.
const crypto = require('crypto');
const QUIZ = require('./quiz');

const rnd = n => crypto.randomInt(n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const oops = m => { const e = new Error(m); e.user = true; throw e; };

const MODES = {
  werewolf: { title: 'Werewolves', place: 'village', evil: ['Werewolf', 'Werewolves'], good: ['Villager', 'The village'],
    seer: 'Seer', doctor: 'Healer', hunter: 'Hunter', jester: 'Jester', out: 'banished',
    kills: ['was found in the snow. Only their slippers were left.', 'went out to check on the reindeer and never came back.', 'opened the door to carol singers. They were not carol singers.', 'was dragged off halfway through a mince pie.'] },
  mafia: { title: 'Mafia', place: 'town', evil: ['Mafioso', 'The Mafia'], good: ['Townsperson', 'The town'],
    seer: 'Detective', doctor: 'Doctor', hunter: 'Loose cannon', jester: 'Jester', out: 'run out of town',
    kills: ['is sleeping with the smoked salmon.', 'was found face down in the trifle.', 'pulled a cracker that turned out not to be a cracker.', 'was wrapped, ribboned and left under the tree.'] },
  traitors: { title: 'Traitors', place: 'castle', evil: ['Traitor', 'The Traitors'], good: ['Faithful', 'The Faithful'], out: 'banished',
    kills: ['did not come down to breakfast.', 'has been murdered in plain sight of the turkey.', 'drank the wrong glass of mulled wine.', 'left an empty chair and half a slice of toast.'] }
};
const ROLES = ['seer', 'doctor', 'hunter', 'jester'];
const PACE = { brisk: 0.6, normal: 1, relaxed: 1.6 };
const SECS = { reveal: 60, night: 35, letter: 20, dawn: 25, mission: 90, missionresult: 25, vote: 60, runoff: 45, verdict: 30, hunter: 45, shot: 20, endvote: 45 };

const SECRET = ['night', 'letter'];
// After their first answer, people with no night job keep getting questions, so everyone taps all night.
const ASKS = ['Who do you suspect most?', 'Who would you suspect next?', 'Who do you trust most?', 'Who is the best liar here?', 'Who has been too quiet?', 'Who will be voted out next?', 'Who would you want on your side?'];
const CHECK = ' Everyone, look at your secret card.';
const newCode = () => Array.from({ length: 4 }, () => pick('BCDFGHJKLMNPQRSTVWXZ')).join('');
const hashPin = (code, pin) => crypto.createHash('sha256').update(code + ':' + pin).digest('hex');

function create(code) {
  return { code, v: 0, seq: 0, hostId: null, phase: 'lobby', players: [], acts: {}, deadline: null, paused: null, usedQ: [],
    settings: { mode: 'werewolf', evil: 0, seer: true, doctor: true, hunter: false, jester: false, gentle: true, reveal: true, ghosts: true, pace: 'normal', talk: 4 } };
}

const P = (s, id) => s.players.find(p => p.id === id);
const living = s => s.players.filter(p => p.alive);
const evils = s => living(s).filter(p => p.role === 'evil');
const M = s => MODES[s.settings.mode];
const isT = s => s.settings.mode === 'traitors';
const suggestedEvil = (mode, n) => mode === 'traitors' ? (n < 6 ? 1 : n < 10 ? 2 : n < 16 ? 3 : 4) : (n < 7 ? 1 : n < 12 ? 2 : n < 16 ? 3 : 4);
const finalAt = s => s.startN < 7 ? 3 : 4;
const roleName = (s, r) => r === 'evil' ? M(s).evil[0] : r === 'good' ? M(s).good[0] : M(s)[r];
const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

function enter(s, { name, pin, avatar }, now) {
  name = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 14);
  pin = String(pin || '');
  if (!name) oops('Enter your name.');
  if (!/^\d{4}$/.test(pin)) oops('Your PIN needs to be 4 digits.');
  const old = s.players.find(p => p.name.toLowerCase() === name.toLowerCase());
  if (old) {
    if (old.lockUntil > now) oops('Too many wrong PINs. Wait a minute and try again.');
    if (old.pin !== hashPin(s.code, pin)) {
      old.fails = (old.fails || 0) + 1;
      if (old.fails >= 5) { old.lockUntil = now + 60000; old.fails = 0; }
      return { error: `Someone called ${old.name} is already in this game and that isn't their PIN. If you're new, pick a different name.` };
    }
    old.fails = 0;
    return { token: old.token };
  }
  if (s.phase !== 'lobby') oops('This game has already started. If you were playing, use the same name and PIN as before.');
  if (s.players.length >= 24) oops('This game is full (24 players).');
  const p = { id: crypto.randomBytes(5).toString('hex'), token: crypto.randomBytes(18).toString('hex'), pin: hashPin(s.code, pin),
    name, avatar: String(avatar || '').slice(0, 8) || '⛄', alive: true, role: null, notes: [] };
  s.players.push(p);
  if (!s.hostId) s.hostId = p.id;
  return { token: p.token };
}

function to(s, phase, now, narr, secs) {
  // narr is the words on screen, then the recordings that say the same thing without names
  const [words, ...say] = [].concat(narr);
  s.phase = phase; s.seq++; s.acts = {}; s.paused = null; s.narr = words; s.say = say.filter(Boolean);
  if (phase === 'day') secs = s.settings.talk * 60;
  else if (secs === undefined && SECS[phase]) secs = SECS[phase] * (PACE[s.settings.pace] || 1);
  // Nights and letters always run on the clock and never end early, so the time taken gives nothing away.
  const timed = SECRET.includes(phase);
  if (timed && s.settings.pace === 'none') secs = SECS[phase] * PACE.relaxed;
  else if (s.settings.pace === 'none') secs = null;
  s.deadline = secs ? now + secs * 1000 : null;
}

function start(s, now) {
  const n = s.players.length, st = s.settings;
  if (n < 4) oops('You need at least 4 players.');
  const evil = st.evil || suggestedEvil(st.mode, n);
  const specials = isT(s) ? [] : ROLES.filter(r => st[r]);
  if (evil * 2 >= n) oops(`${evil} ${M(s).evil[1].replace('The ', '')} is too many for ${n} players.`);
  if (evil + specials.length > n) oops('There are more special roles than players. Turn one off.');
  const deck = shuffle([...Array(evil).fill('evil'), ...specials, ...Array(n - evil - specials.length).fill('good')]);
  s.players.forEach((p, i) => Object.assign(p, { role: deck[i], alive: true, cause: null, hidden: false, notes: [], sus: [0, 0], against: 0, turned: false, lastSave: null }));
  Object.assign(s, { startN: n, startEvil: evil, round: 0, pot: 0, shield: null, final: false, recruited: false, hunterDone: false, winner: null, dead: [], votes: null, result: null, quiz: null, tied: null });
  to(s, 'reveal', now, [`Welcome to the ${M(s).place}. There ${evil === 1 ? 'is one ' + M(s).evil[0] : 'are ' + evil + ' ' + M(s).evil[1].replace('The ', '')} among you. Look at your secret card, and don't let anyone see it.`, `reveal-${st.mode}`, `count-${st.mode}-${evil > 4 ? 'many' : evil}`, 'card']);
}

const canRecruit = s => isT(s) && !s.recruited && !s.final && s.startEvil > 1 && evils(s).length === 1 && living(s).length > finalAt(s) + 1;
const quietNight = s => s.round === 1 && s.settings.gentle;

function goNight(s, now) {
  if (win(s, now)) return;
  if (isT(s)) {
    if (living(s).length <= 2) return finish(s, now);
    if (s.final) return to(s, 'endvote', now, ['If you believe every Traitor has gone, vote to end the game. If anyone wants to banish again, you go back to the round table.', 'endvote']);
    if (living(s).length <= finalAt(s)) return goFinal(s, now);
  }
  s.round++; s.dead = []; s.votes = null; s.result = null;
  to(s, 'night', now, [`Night falls on the ${M(s).place}. Everyone, answer the questions on your phone until time runs out. Keep a straight face.` + (quietNight(s) ? ' Nobody will be harmed tonight.' : ''), `night-${s.settings.mode}`, quietNight(s) && 'quiet']);
}
function goFinal(s, now) {
  s.final = true; s.votes = null; s.result = null;
  to(s, 'day', now, [`Only ${living(s).length} of you remain. There are no more murders, and from now on nobody's identity is revealed. If a single Traitor is left at the end, the Traitors win.`, 'final']);
}
function goDay(s, now) {
  if (win(s, now)) return;
  if (isT(s)) {
    if (living(s).length <= 2) return finish(s, now);
    if (living(s).length <= finalAt(s)) return goFinal(s, now);
    return goMission(s, now);
  }
  startTalk(s, now);
}
function startTalk(s, now) {
  s.votes = null; s.result = null;
  to(s, 'day', now, [isT(s) ? 'Gather at the round table. Who among you is a Traitor?' : `The ${M(s).place} gathers. Talk it over. Who do you suspect?`, `day-${s.settings.mode}`]);
}
function goMission(s, now) {
  if (QUIZ.length - s.usedQ.length < 5) s.usedQ = [];
  const idx = shuffle(QUIZ.map((_, i) => i).filter(i => !s.usedQ.includes(i))).slice(0, 5);
  s.usedQ.push(...idx);
  s.quiz = idx.map(i => { const [q, ...o] = QUIZ[i]; const opts = shuffle(o); return { q, opts, c: opts.indexOf(o[0]) }; });
  to(s, 'mission', now, ["Time for today's mission. Five questions, on your own phone, no conferring. Every right answer adds a chocolate coin to the pot, and the best score secretly wins a shield for tonight.", 'mission']);
}

function finish(s, now, who, why) {
  if (!who) who = evils(s).length ? 'evil' : 'good';
  s.winner = who;
  const names = s.players.filter(p => p.role === 'evil').map(p => p.name);
  const base = names.length === 1 ? `${names[0]} was the ${M(s).evil[0]}.` : `${list(names)} were ${M(s).evil[1].replace('The ', 'the ')}.`;
  const pot = isT(s) && s.pot ? ` They win ${s.pot} chocolate coin${s.pot === 1 ? '' : 's'}.` : '';
  to(s, 'over', now, [(why || (who === 'evil' ? `${M(s).evil[1]} win!` : `${M(s).good[1]} win${isT(s) ? '' : 's'}!`)) + pot + ' ' + base, who === 'jester' ? 'win-jester' : `win-${s.settings.mode}-${who}`, 'truth'], null);
}
function win(s, now) {
  const e = evils(s).length, l = living(s).length;
  if (s.final) { if (l && e === l) { finish(s, now, 'evil'); return true; } return false; }
  if (!e) { finish(s, now, 'good'); return true; }
  if (isT(s) ? e === l : e * 2 >= l) { finish(s, now, 'evil'); return true; }
  return false;
}
function kill(s, p, cause) {
  p.alive = false; p.cause = cause; p.round = s.round;
  p.hidden = cause !== 'left' && (s.final || !s.settings.reveal);
  s.dead.push(p.id);
}
const was = (s, p) => p.hidden ? '' : ` They were ${/^(Faithful)$/.test(roleName(s, p.role)) ? roleName(s, p.role) : an(roleName(s, p.role))}.`;
const wasClip = (s, p) => !p.hidden && `was-${s.settings.mode}-${p.role}`;
const hunterWaiting = s => !s.hunterDone && s.players.find(p => p.role === 'hunter' && !p.alive && p.cause !== 'left');

function tally(votes) {
  const c = {}; votes.forEach(v => { c[v] = (c[v] || 0) + 1; });
  const max = Math.max(0, ...Object.values(c));
  return { max, top: Object.keys(c).filter(k => c[k] === max) };
}

const idle = p => !['evil', 'doctor', 'seer'].includes(p.role);
function resolveNight(s, now) {
  const L = living(s), wolves = evils(s);
  for (const p of L) {
    const t = s.acts[p.id] && P(s, s.acts[p.id].target);
    if (!t) continue;
    if (p.role === 'seer') p.notes.push(`Night ${s.round}: ${t.name} ${t.role === 'evil' ? 'is ' + (M(s).evil[0] === 'Mafioso' ? 'in the Mafia' : an(M(s).evil[0])) : 'is not ' + (M(s).evil[0] === 'Mafioso' ? 'in the Mafia' : an(M(s).evil[0]))}.`);
    if (p.role === 'doctor') { p.lastSave = t.id; p.notes.push(`Night ${s.round}: you protected ${t.name}.`); }
    if (p.role === 'evil') p.notes.push(`Night ${s.round}: you chose ${t.name}.`);
    if (idle(p)) { // everyone's card gets a new line, so everyone has something to read in the morning
      const f = P(s, s.acts[p.id].first) || t;
      p.notes.push(`Night ${s.round}: you suspected ${f.name}.`); p.sus[1]++; if (f.role === 'evil') p.sus[0]++;
    }
  }
  const { top } = tally(wolves.map(w => s.acts[w.id] && s.acts[w.id].target).filter(Boolean));
  const victim = top.length ? P(s, pick(top)) : null;
  const sendLetter = canRecruit(s) && victim && s.acts[wolves[0].id].recruit;
  const shield = s.shield; s.shield = null;
  if (sendLetter) {
    s.recruited = true; s.letterTo = victim.id;
    return to(s, 'letter', now, ['A letter is being slipped under a door. Everyone, check your phone.', 'letter']);
  }
  const saved = victim && living(s).some(p => p.role === 'doctor' && s.acts[p.id] && s.acts[p.id].target === victim.id);
  if (victim && !quietNight(s) && !saved && victim.id !== shield) {
    kill(s, victim, 'night');
    const k = rnd(M(s).kills.length);
    return to(s, 'dawn', now, [`Morning. ${victim.name} ${M(s).kills[k]}${was(s, victim)}${CHECK}`, `kill-${s.settings.mode}-${k}`, wasClip(s, victim), 'check']);
  }
  if (victim && victim.id === shield && !quietNight(s)) victim.notes.push(`Night ${s.round}: they came for you, and your shield held.`);
  to(s, 'dawn', now, [(quietNight(s) ? 'Morning. Everyone slept soundly, and everyone is still here. It will not last.' : 'Morning. Against all odds, nobody died in the night.') + CHECK, quietNight(s) ? 'dawn-quiet' : 'dawn-none', 'check']);
}
function resolveLetter(s, now) {
  const p = P(s, s.letterTo);
  if (p && p.alive && s.acts[p.id] && s.acts[p.id].choice === 'yes') {
    p.role = 'evil'; p.turned = true; p.notes.push(`Night ${s.round}: you accepted the letter. You are now a Traitor.`);
  }
  s.letterTo = null;
  to(s, 'dawn', now, ['Morning. Nobody was murdered. But a letter was sent in the night, and somebody here knows what it said.' + CHECK, 'dawn-letter', 'check']);
}
function resolveMission(s, now) {
  let best = null, total = 0;
  for (const p of shuffle(living(s))) {
    const a = s.acts[p.id]; if (!a) continue;
    const n = a.a.filter((x, i) => x === s.quiz[i].c).length; total += n;
    if (n && (!best || n > best.n || (n === best.n && a.at < best.at))) best = { id: p.id, n, at: a.at };
  }
  s.quiz.forEach((q, i) => { q.right = living(s).filter(p => s.acts[p.id] && s.acts[p.id].a[i] === q.c).length; });
  s.pot += total; s.shield = best && best.id; s.quizN = living(s).length;
  to(s, 'missionresult', now, [`You earned ${total} chocolate coin${total === 1 ? '' : 's'}. The pot now holds ${s.pot}. ` + (best ? 'One of you has won a shield, and is safe from murder tonight. Check your secret card.' : 'Nobody won the shield.'), total ? 'coins' : 'coins-none', best ? 'shield' : 'shield-none']);
}
function resolveVote(s, now) {
  const votes = living(s).filter(p => s.acts[p.id]).map(p => ({ from: p.id, to: s.acts[p.id].target }));
  s.votes = votes;
  votes.forEach(v => { const t = P(s, v.to); if (t) t.against++; });
  const { top } = tally(votes.map(v => v.to));
  let out = null, how = '';
  if (top.length === 1) { if (top[0] !== 'none') out = P(s, top[0]); }
  else if (top.length > 1 && s.phase === 'vote' && !top.includes('none')) {
    s.tied = top;
    return to(s, 'runoff', now, [`It's a tie between ${list(top.map(t => P(s, t).name))}. Vote again, between them only.`, 'tie']);
  } else if (top.length > 1 && isT(s)) { out = P(s, pick(top)); how = 'Tied again, so fate decides. '; }
  s.tied = null; s.dead = [];
  if (!out) { s.result = null; return to(s, 'verdict', now, ['The votes are in, and nobody goes. Sleep well.', 'verdict-none']); }
  kill(s, out, 'vote'); s.result = out.id;
  to(s, 'verdict', now, [`${how}${out.name} has been ${M(s).out}.` + (s.final ? ' Their identity stays secret for now.' : was(s, out)), how && 'fate', `out-${s.settings.mode}`, s.final ? 'secret' : wasClip(s, out)]);
}
function goHunter(s, now, then) {
  s.then = then; s.hunterDone = true; s.hunterId = s.players.find(p => p.role === 'hunter').id;
  to(s, 'hunter', now, [`But ${P(s, s.hunterId).name} was the ${M(s).hunter}, and gets one last shot. Who are they taking with them?`, `hunter-${s.settings.mode}`]);
}
function resolveHunter(s, now) {
  const a = s.acts[s.hunterId], t = a && P(s, a.target);
  if (t && t.alive) { kill(s, t, 'shot'); return to(s, 'shot', now, [`${P(s, s.hunterId).name} takes ${t.name} down with them.${was(s, t)}`, 'shot', wasClip(s, t)]); }
  to(s, 'shot', now, [`${P(s, s.hunterId).name} lowers their aim and spares you all.`, 'spared']);
}

function resolve(s, now) {
  switch (s.phase) {
    case 'reveal': return goNight(s, now);
    case 'night': return resolveNight(s, now);
    case 'letter': return resolveLetter(s, now);
    case 'dawn': return hunterWaiting(s) ? goHunter(s, now, 'day') : goDay(s, now);
    case 'mission': return resolveMission(s, now);
    case 'missionresult': return startTalk(s, now);
    case 'day': return to(s, 'vote', now, ['Time to vote. Choose on your phone. Every vote will be shown to everyone.', 'vote']);
    case 'vote': case 'runoff': return resolveVote(s, now);
    case 'verdict': {
      const p = s.result && P(s, s.result);
      if (p && p.role === 'jester' && p.cause === 'vote') return finish(s, now, 'jester', `${p.name} was the Jester, and being voted out was the plan all along. ${p.name} wins!`);
      return hunterWaiting(s) ? goHunter(s, now, 'night') : goNight(s, now);
    }
    case 'hunter': return resolveHunter(s, now);
    case 'shot': return s.then === 'day' ? goDay(s, now) : goNight(s, now);
    case 'endvote': {
      const L = living(s), a = L.map(p => s.acts[p.id] && s.acts[p.id].choice);
      if (a.some(Boolean) && a.every(c => c !== 'again')) return finish(s, now);
      s.votes = null; s.result = null;
      return to(s, 'day', now, ['Somebody still smells a rat. Back to the round table for another banishment.', 'again']);
    }
  }
}

function targets(s, p) {
  const L = living(s).map(x => x.id);
  if (s.phase === 'hunter') return L;
  if (s.phase === 'runoff') return s.tied.filter(t => t !== p.id);
  if (s.phase === 'night') {
    if (p.role === 'doctor') return L.filter(t => t !== p.lastSave);
    if (p.role === 'evil') return L.filter(t => P(s, t).role !== 'evil');
  }
  return L.filter(t => t !== p.id);
}
const acting = s => s.phase === 'hunter' ? [P(s, s.hunterId)].filter(Boolean) : ['lobby', 'over'].includes(s.phase) ? [] : living(s);
const doneActing = (s, p) => { const a = s.acts[p.id]; return !!a && (s.phase !== 'mission' || a.a.length >= 5); };
function maybeAdvance(s, now) {
  if (SECRET.includes(s.phase)) return;
  const w = acting(s);
  if (!w.length) { if (s.phase === 'hunter') resolve(s, now); return; }
  if (!s.paused && w.every(p => doneActing(s, p))) resolve(s, now);
}

function act(s, p, a, now) {
  if (a.seq !== s.seq) return; // tapped just as the phase changed
  if (s.paused) oops('The game is paused.');
  if (!acting(s).some(x => x.id === p.id)) return;
  const opt = { hunter: 1, vote: !isT(s), runoff: !isT(s) }[s.phase];
  switch (s.phase) {
    case 'night': case 'vote': case 'runoff': case 'hunter':
      if (!(targets(s, p).includes(a.target) || (a.target === 'none' && opt))) oops("You can't choose them.");
      { const was = s.acts[p.id], n = s.phase === 'night';
        s.acts[p.id] = { target: a.target, recruit: n && p.role === 'evil' && canRecruit(s) && !!a.recruit, on: n && !!a.recruit, first: was ? was.first : a.target, n: was ? was.n + 1 : 1 }; }
      break;
    case 'letter': if (!['yes', 'no'].includes(a.choice)) return; s.acts[p.id] = { choice: a.choice }; break;
    case 'endvote': if (!['end', 'again'].includes(a.choice)) return; s.acts[p.id] = { choice: a.choice }; break;
    case 'mission': {
      const m = s.acts[p.id] || (s.acts[p.id] = { a: [], at: 0 });
      if (a.q !== m.a.length || m.a.length >= 5 || ![0, 1, 2, 3].includes(a.a)) return;
      m.a.push(a.a); m.at = now; break;
    }
    default: s.acts[p.id] = { ready: true };
  }
  maybeAdvance(s, now);
}

// p is the player asking, or null when it's the TV that opened the game. The TV gets the simple controls only.
function host(s, p, a, now) {
  if (p ? p.id !== s.hostId : !['settings', 'start', 'pause', 'sethost', 'lobby'].includes(a.do)) oops('Only the host can do that.');
  if (!p && a.do === 'settings') a = { do: 'settings', set: { mode: (a.set || {}).mode } };
  if (!p && a.do === 'lobby' && s.phase !== 'over') return;
  switch (a.do) {
    case 'settings': {
      if (s.phase !== 'lobby') oops('Settings can only change before the game starts.');
      const n = a.set || {}, st = s.settings;
      if (MODES[n.mode]) { if (n.mode !== st.mode) st.evil = 0; st.mode = n.mode; }
      if (Number.isInteger(n.evil) && n.evil >= 0 && n.evil <= 8) st.evil = n.evil;
      for (const k of [...ROLES, 'gentle', 'reveal', 'ghosts']) if (typeof n[k] === 'boolean') st[k] = n[k];
      if (['brisk', 'normal', 'relaxed', 'none'].includes(n.pace)) st.pace = n.pace;
      if (Number.isInteger(n.talk) && n.talk >= 1 && n.talk <= 15) st.talk = n.talk;
      return;
    }
    case 'start': if (s.phase !== 'lobby') return; return start(s, now);
    case 'skip': if (a.seq !== s.seq || ['lobby', 'over'].includes(s.phase)) return; return resolve(s, now);
    case 'pause':
      if (['lobby', 'over'].includes(s.phase)) return;
      if (s.paused) { s.deadline = s.paused.left ? now + s.paused.left : null; s.paused = null; maybeAdvance(s, now); }
      else { s.paused = { left: s.deadline ? Math.max(1000, s.deadline - now) : 0 }; s.deadline = null; }
      return;
    case 'more': if (s.paused && s.paused.left) s.paused.left += 60000; else if (s.deadline) s.deadline += 60000; return;
    case 'sethost': if (P(s, a.id)) s.hostId = a.id; return;
    case 'remove': {
      const t = P(s, a.id); if (!t || t.id === s.hostId) oops("The host can't be removed. Make someone else host first.");
      if (s.phase === 'lobby') { s.players = s.players.filter(x => x !== t); return; }
      if (!t.alive || s.phase === 'over') return;
      kill(s, t, 'left'); s.dead = s.dead.filter(d => d !== t.id); delete s.acts[t.id];
      if (s.shield === t.id) s.shield = null;
      if (s.tied) { s.tied = s.tied.filter(x => x !== t.id); if (s.tied.length < 2) { s.tied = null; for (const k in s.acts) delete s.acts[k]; to(s, 'vote', now, ['One of the tied players has left, so vote again.', 'revote']); } }
      for (const k in s.acts) if (s.acts[k].target === t.id) delete s.acts[k];
      if (!win(s, now)) { if (isT(s) && living(s).length <= 2) finish(s, now); else maybeAdvance(s, now); }
      return;
    }
    case 'lobby':
      s.phase = 'lobby'; s.seq++; s.deadline = null; s.paused = null; s.acts = {}; s.narr = ''; s.say = [];
      s.players.forEach(x => Object.assign(x, { role: null, alive: true, cause: null, hidden: false, notes: [] }));
      s.votes = null; s.result = null; s.tied = null; s.quiz = null; s.dead = []; s.final = false; s.shield = null;
      return;
  }
}

// Leaving before the start takes you off the list. Mid-game you stay in, so you can log back in.
function leave(s, p) {
  if (s.phase !== 'lobby') return;
  s.players = s.players.filter(x => x !== p);
  if (s.hostId === p.id) s.hostId = s.players.length ? s.players[0].id : null;
}

function tick(s, now) {
  if (s.deadline && !s.paused && now >= s.deadline) { resolve(s, now); return true; }
  return false;
}

// ---------- what each person is allowed to see ----------
function blurb(s, r) {
  const m = M(s), E = m.evil[0], Es = m.evil[1].replace('The ', '');
  return {
    evil: isT(s) ? 'Each night you murder one of the Faithful. Lie, blend in, and still be here at the end.' : `Each night you choose a victim. You win once you make up half of the ${m.place}.`,
    good: isT(s) ? 'Find the Traitors and banish them before the end.' : `You have no special power. Work out who the ${Es} are and vote them out.`,
    seer: `Each night, pick one person and learn whether they are ${E === 'Mafioso' ? 'in the Mafia' : an(E)}. The answer appears on this card in the morning.`,
    doctor: 'Each night, pick one person to protect. You can choose yourself, but not the same person two nights running.',
    hunter: 'If you are killed or voted out, you get one last shot and can take someone with you.',
    jester: `You only win if the ${m.place} votes you out. Act suspicious, but not too suspicious.`
  }[r];
}
function prompt(s, p) {
  const isActor = acting(s).some(x => x.id === p.id), a = s.acts[p.id], m = M(s);
  if (!isActor) return null;
  const T = (title, text, extra) => Object.assign({ kind: 'pick', title, text, targets: targets(s, p), picked: a ? a.target : null }, extra);
  switch (s.phase) {
    case 'night': {
      // Every screen has the same names, the same switch and one line of small print, whoever is holding it.
      const q = quietNight(s), all = living(s).map(x => x.id), last = 'The last name you tap is the one that counts.';
      const N = (text, status, sw) => T('Choose someone', text, { night: true, show: all, status, sw: isT(s) ? { on: !!(a && a.on), t: sw || 'I feel sure about this', s: sw ? 'Invite, don’t murder. One chance only.' : 'Just for you. Nobody else sees it.' } : null });
      if (p.role === 'evil') {
        const mates = evils(s).filter(x => x !== p);
        const said = mates.map(x => `${x.name}: ${s.acts[x.id] ? P(s, s.acts[x.id].target).name : 'no choice yet'}.`).join(' ');
        return N(q ? 'Who would you go for? Nobody dies tonight.' : mates.length ? 'Who should die? Try to agree.' : 'Who should die tonight?', said || last, canRecruit(s) && 'Send a letter instead');
      }
      if (p.role === 'seer') return N('Whose true nature do you want to know?', last);
      if (p.role === 'doctor') return N('Who do you want to protect?', last);
      const n = a ? a.n : 0;
      return N(ASKS[n ? 1 + (n - 1) % (ASKS.length - 1) : 0], 'Your answers stay private.');
    }
    case 'letter': return p.id === s.letterTo
      ? { kind: 'choice', title: 'The letter is for you', text: 'The last Traitor wants you to join them. Accept, and you become a Traitor and win or lose with them. Refuse, and you stay Faithful.', options: [['yes', 'Accept'], ['no', 'Refuse']], picked: a && a.choice }
      : { kind: 'choice', title: 'No letter for you', text: 'Somebody else is reading an invitation right now. Tap either button, and take your time over it, so that nobody can tell it was not you.', options: [['yes', 'Phew'], ['no', 'What a shame']], picked: a && a.choice };
    case 'mission': return { kind: 'quiz', title: 'Mission', n: a ? a.a.length : 0, qs: s.quiz.map(q => ({ q: q.q, opts: q.opts })) };
    case 'vote': return T(isT(s) ? 'Who do you banish?' : 'Who gets your vote?', '', { none: !isT(s) && 'Nobody' });
    case 'runoff': { const t = T('Vote again', 'Only the tied players are in the running.', { none: !isT(s) && 'Nobody' }); return t; }
    case 'hunter': return T('Your last shot', 'Who are you taking with you?', { none: 'Nobody' });
    case 'endvote': return { kind: 'choice', title: 'End it here?', text: 'The game only ends if everyone agrees.', options: [['end', 'End the game'], ['again', 'Banish again']], picked: a && a.choice };
    case 'reveal': return { kind: 'ready', label: "I've seen my card", picked: !!a };
    case 'day': return { kind: 'ready', label: 'Ready to vote', picked: !!a };
    default: return { kind: 'ready', label: 'Continue', picked: !!a };
  }
}
function awards(s) {
  const out = [], sl = s.players.filter(p => p.sus && p.sus[1] && p.sus[0]).sort((a, b) => b.sus[0] / b.sus[1] - a.sus[0] / a.sus[1] || b.sus[1] - a.sus[1])[0];
  if (sl) out.push(['Best nose for trouble', sl.name, `right on ${sl.sus[0]} of ${sl.sus[1]} night-time hunches`]);
  const ac = s.players.slice().sort((a, b) => b.against - a.against)[0];
  if (ac && ac.against) out.push(['Most accused', ac.name, `${ac.against} vote${ac.against === 1 ? '' : 's'} against`]);
  return out;
}

function view(s, p, now) {
  const over = s.phase === 'over', ghost = p && !p.alive && s.settings.ghosts && s.phase !== 'lobby' && !over;
  const show = x => x.role && (over || ghost || (!x.alive && !x.hidden));
  const out = {
    code: s.code, v: s.v, seq: s.seq, phase: s.phase, round: s.round || 0, narr: s.narr || '', say: s.say || [], settings: s.settings, title: M(s).title,
    names: { evil: M(s).evil[1].replace('The ', ''), seer: MODES[isT(s) ? 'werewolf' : s.settings.mode].seer, doctor: MODES[isT(s) ? 'werewolf' : s.settings.mode].doctor, hunter: MODES[isT(s) ? 'werewolf' : s.settings.mode].hunter, jester: 'Jester' },
    suggested: suggestedEvil(s.settings.mode, Math.max(4, s.players.length)), hostId: s.hostId, hasTv: !!s.tvToken,
    left: s.paused ? s.paused.left || null : s.deadline ? Math.max(0, s.deadline - now) : null, paused: !!s.paused, final: !!s.final, pot: s.pot || 0,
    players: s.players.map(x => ({ id: x.id, name: x.name, avatar: x.avatar, alive: x.alive, cause: x.cause || null,
      role: show(x) ? roleName(s, x.role) + (x.turned && x.role === 'evil' ? ' (recruited)' : '') : null, evil: show(x) ? x.role === 'evil' : null,
      done: !SECRET.includes(s.phase) && acting(s).some(y => y.id === x.id) ? doneActing(s, x) : null })),
    dead: s.phase === 'dawn' || s.phase === 'verdict' || s.phase === 'shot' ? s.dead : [],
    votes: ['verdict', 'runoff'].includes(s.phase) ? s.votes : null,
    quiz: s.phase === 'missionresult' ? s.quiz.map(q => ({ q: q.q, a: q.opts[q.c], right: q.right, of: s.quizN })) : null,
    winner: over ? s.winner : null, awards: over ? awards(s) : null
  };
  if (p) {
    out.me = { id: p.id, host: p.id === s.hostId, alive: p.alive, ghost: !!ghost };
    if (p.role) out.me.card = { role: roleName(s, p.role), evil: p.role === 'evil', blurb: blurb(s, p.role), notes: p.notes,
      mates: p.role === 'evil' ? s.players.filter(x => x.role === 'evil' && x !== p).map(x => x.name + (x.alive ? '' : ' (out)')) : [], shield: s.shield === p.id };
    out.me.prompt = prompt(s, p);
  }
  return out;
}

module.exports = { create, enter, act, host, leave, tick, view, newCode, MODES, _: { living, evils } };
