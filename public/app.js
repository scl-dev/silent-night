// Built from src/app.js. Edit that file, then run src/build.js.
// Small gaps in the browsers built into older TVs.
if (!Object.entries) Object.entries = function (o) { return Object.keys(o).map(function (k) { return [k, o[k]]; }); };
if (!String.prototype.padStart) String.prototype.padStart = function (n, c) { var s = String(this); while (s.length < n) s = c + s; return s; };
if (window.NodeList && !NodeList.prototype.forEach) NodeList.prototype.forEach = Array.prototype.forEach;
if (!Array.prototype.includes) Array.prototype.includes = function (x) { return this.indexOf(x) >= 0; };
if (!window.URLSearchParams) window.URLSearchParams = function (s) {
  var m = {}; String(s).replace(/^\?/, '').split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) m[decodeURIComponent(p.slice(0, i))] = decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' ')); });
  this.get = function (k) { return k in m ? m[k] : null; }; this.set = function (k, v) { m[k] = String(v); }; this['delete'] = function (k) { delete m[k]; };
};
'use strict';
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var VERSION = '2.1';
// The screens' words in Spanish from Spain. The server's words are in lib/lang/es.js.
var ES = {
    '1 player': '1 jugador', '{n} players': '{n} jugadores', '{n} people': '{n} personas', '{n} coins': '{n} monedas',
    'Silent Night': 'Noche de Paz', 'Silent Night version {v}': 'Noche de Paz, versión {v}', 'Version {v}': 'Versión {v}',
    'Werewolves': 'Hombres lobo', 'Mafia': 'Mafia', 'Traitors': 'Traidores',
    'Werewolves, Mafia and Traitors for the whole family. Someone in this house is lying.': 'Hombres lobo, Mafia y Traidores para toda la familia. En esta casa hay alguien que miente.',
    'Good evening. Someone in this house is lying.': 'Buenas noches. En esta casa hay alguien que miente.',
    // headings
    'Your secret card': 'La carta secreta', 'Night {n}': 'Noche {n}', 'A letter': 'Una carta', 'Morning': 'Buenos días', 'The mission': 'La misión', 'Mission over': 'Misión terminada',
    'Final round table': 'La última mesa redonda', 'The round table': 'La mesa redonda', 'Talk it over': 'Habladlo', 'The vote': 'La votación', 'A tie': 'Empate', 'The verdict': 'El veredicto',
    'One last shot': 'El último disparo', 'End it here?': '¿Lo dejamos aquí?', 'The Jester wins': 'Gana el Bufón',
    'Werewolves win': 'Ganan los hombres lobo', 'Mafia win': 'Gana la Mafia', 'Traitors win': 'Ganan los traidores',
    'The village wins': 'Gana la aldea', 'The town wins': 'Gana la ciudad', 'The Faithful win': 'Ganan los fieles',
    // home and joining
    'Use this as the big screen': 'Usar como pantalla grande', 'Join a game': 'Unirse a una partida', 'Start a new game': 'Crear una partida', 'Show a game on this screen': 'Ver una partida en esta pantalla',
    'Show on this screen': 'Ver en esta pantalla', 'For a TV or laptop everyone can see. It shows the story and reads it aloud. It never shows secrets.': 'Para una tele o un portátil que vea todo el mundo. Cuenta la historia en voz alta y nunca enseña secretos.',
    'Game code': 'Código de la partida', 'Show the game': 'Ver la partida', 'Back': 'Volver', 'New game': 'Partida nueva', 'Join the game': 'Únete a la partida',
    'Your name': 'Tu nombre', 'Choose a 4-digit PIN': 'Elige un PIN de 4 cifras',
    "You'll need your name and PIN to get back in if you swap phones. Don't use your bank PIN.": 'Necesitarás tu nombre y tu PIN para volver a entrar si cambias de móvil. No uses el PIN del banco.',
    'Pick a picture': 'Elige un dibujo', 'Family password': 'Contraseña familiar', 'Create the game': 'Crear la partida', 'Join': 'Unirme',
    'No game here': 'Aquí no hay partida', 'Open a new game': 'Abrir una partida nueva',
    // before the game
    'Your game': 'Tu partida', 'You’re in': 'Ya estás dentro', 'Join at {site} with the code {code}': 'Entrad en {site} con el código {code}', 'Send the link': 'Enviar el enlace', 'Open the big screen': 'Abrir la pantalla grande',
    'To show this game on a TV or laptop, open the same address there. If it shows a different code, choose {b} and enter {code}.': 'Para ver esta partida en una tele o un portátil, abre allí la misma dirección. Si sale otro código, elige {b} y escribe {code}.',
    'Show a different game': 'Ver otra partida', 'Join a different game': 'Ir a otra partida', 'Which game?': '¿A qué jugamos?',
    'Each night the Werewolves pick a victim. Each day everyone votes someone out. The village wins by getting rid of every Werewolf.': 'Cada noche, los hombres lobo eligen a una víctima. Cada día, entre todos votáis a quién echar. La aldea gana si se libra de todos los hombres lobo.',
    'The same game in sharper suits. The Mafia strike at night, and the town votes by day.': 'El mismo juego, pero con mejores trajes. La Mafia actúa de noche y la ciudad vota de día.',
    'Traitors murder by night. By day there’s a quiz mission for coins and a secret shield, then the round table. If any Traitor reaches the end, the Traitors win.': 'Los traidores asesinan de noche. De día hay una misión con preguntas para ganar monedas y un escudo secreto, y después, la mesa redonda. Si algún traidor llega al final, ganan los traidores.',
    'Game settings': 'Ajustes de la partida', 'Language': 'Idioma', 'For everyone in this game': 'Para toda la partida', '{a} suggested for {b} players': 'Para {b} jugadores, mejor {a}', 'Auto': 'Auto',
    'Checks one person each night': 'Investiga a una persona cada noche', 'Protects one person each night': 'Protege a una persona cada noche', 'Takes someone down with them': 'Se lleva a alguien por delante', 'Wins by getting voted out': 'Gana si votan para echarle',
    'Talking time': 'Tiempo para hablar', 'You can all skip ahead when ready': 'Si queréis, podéis votar antes', 'Other timers': 'Otros tiempos', 'Voting, night and so on': 'La votación, la noche y lo demás',
    'Brisk': 'Rápido', 'Normal': 'Normal', 'Relaxed': 'Con calma', 'Off': 'Sin límite',
    'Peaceful first night': 'Primera noche tranquila', 'Nobody is out before they’ve played': 'Nadie se va sin haber jugado', 'Reveal identities': 'Revelar identidades', 'Show who someone was when they go': 'Enseñar la carta de quien se va',
    'Let the dead see everything': 'Los muertos lo ven todo', 'Turn off if they can’t keep a secret': 'Quítalo si no saben guardar un secreto',
    'Host': 'Al mando', 'Make host': 'Dar el mando', 'Remove': 'Quitar', 'Less': 'Menos', 'More': 'Más',
    'Need {n} more to start': 'Para empezar, faltan: {n}', 'Start the game': 'Empezar la partida', 'Need {n} more': 'Faltan: {n}', 'Start': 'Empezar',
    'Waiting for {name} to start, or anyone can press Start on the big screen.': 'Esperando a que empiece {name}. También podéis pulsar Empezar en la pantalla grande.', 'Waiting for {name} to start.': 'Esperando a que {name} empiece la partida.',
    // during the game
    'Your secret card. Press and hold to look.': 'Tu carta secreta. Mantén pulsado para verla.', 'Hold to see your card': 'Mantén pulsado para ver tu carta', 'With you:': 'De tu lado:',
    'You hold the shield. You can’t be murdered tonight.': 'Tienes el escudo. Esta noche no pueden asesinarte.',
    'Waiting for the others': 'Esperando a los demás', 'All five answered. Waiting for the others.': 'Ya has contestado las cinco. Esperando a los demás.', 'Question {a} of {b}': 'Pregunta {a} de {b}',
    'Chosen. You can change your mind until everyone is done.': 'Elegido. Puedes cambiar de idea hasta que terminen todos.', 'Pick someone else.': 'Elige a otra persona.',
    '{a} of {b} have seen their card': 'Han visto su carta {a} de {b}', '{a} of {b} ready to vote': 'Quieren votar ya {a} de {b}', 'Waiting for {who}': 'Falta por contestar: {who}',
    'You’re out, so you can see everyone’s identity below. Not a word.': 'Estás fuera, así que abajo puedes ver la identidad de todos. Ni una palabra.', 'You’re out. Not a word to the living.': 'Estás fuera. Ni una palabra a los vivos.',
    'Out': 'Fuera', 'Nobody': 'Nadie', '{a} of {b} got it': 'Acertaron {a} de {b}', 'The game is paused.': 'La partida está en pausa.', 'Paused': 'En pausa',
    'Play again': 'Jugar otra vez', 'Press Play again on the big screen for another game.': 'Pulsad Jugar otra vez en la pantalla grande para echar otra partida.', 'The host can start another game.': 'Quien está al mando puede empezar otra partida.',
    'Host controls': 'Controles de la partida', 'Resume': 'Seguir', 'Pause': 'Pausa', 'Add a minute': 'Un minuto más', 'Move on': 'Pasar a lo siguiente', 'Move on skips anyone who hasn’t chosen.': 'Al pasar a lo siguiente, no se espera a quien no haya elegido.', 'Abandon this game': 'Abandonar esta partida',
    'This phone': 'Este móvil', 'Stop reading aloud': 'Dejar de leer en voz alta', 'Read the story aloud': 'Leer la historia en voz alta', 'Switch player': 'Cambiar de jugador',
    'Sharing a phone? Switch player, then log in with the next person’s name and PIN.': '¿Compartís móvil? Cambia de jugador y entra con el nombre y el PIN de la siguiente persona.',
    // big screen
    'Scan with your phone, or go to {site} and enter': 'Escanead el código con el móvil, o entrad en {site} y escribid', 'The first person to join is the host.': 'La primera persona en entrar estará al mando.', '{name} is the host.': '{name} está al mando.', 'Change host': 'Pasar el mando',
    '{n} here so far. You need at least 4.': 'De momento, {n}. Hacen falta al menos 4.', 'Turn on sound': 'Activar el sonido', 'Test sound': 'Probar el sonido', 'Game {code}': 'Partida {code}', 'Pot: {n} coins': 'Bote: {n} monedas',
    // questions and problems
    'Remove {name} from the game?': '¿Quitar a {name} de la partida?', 'Make {name} the host?': '¿Dar el mando a {name}?', 'Abandon this game and go back to the start?': '¿Abandonar esta partida y volver al principio?',
    'Log out on this phone? You can log back in with your name and PIN.': '¿Salir en este móvil? Podrás volver a entrar con tu nombre y tu PIN.', 'Leave this game and join a different one?': '¿Salir de esta partida e ir a otra?', 'Join a different game? You can come back to this one with your name and PIN.': '¿Ir a otra partida? Podrás volver a esta con tu nombre y tu PIN.',
    'Link copied.': 'Enlace copiado.', 'Something went wrong.': 'Algo ha salido mal.', 'That didn’t go through. Try again.': 'No ha llegado. Inténtalo otra vez.', 'Lost touch with the game. Still trying.': 'Se ha perdido la conexión con la partida. Seguimos intentándolo.', 'The game server didn’t answer. Check the connection.': 'El servidor no contesta. Comprueba la conexión.'
};
// _('English words') gives the words in this game's language. {name} marks where a value goes.
var pageLang = 'en';
var lang = function () { return (V && V.settings.lang) || pageLang; };
var missing = [];
function _(k, o) {
    var s = k;
    if (lang() === 'es') {
        if (ES[k])
            s = ES[k];
        else
            missing.push(k);
    }
    return o ? s.replace(/\{(\w+)\}/g, function (m, n) { return o[n]; }) : s;
}
var $ = function (s) { return document.querySelector(s); }, app = $('#app');
var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); };
var q = new URLSearchParams(location.search);
var AV = ['🎅', '🤶', '⛄', '🦌', '🧝', '🐧', '🎄', '🎁', '⭐', '🔔', '🕯️', '🧦', '🍪', '🦃', '🥧', '🍷', '🐑', '🫏', '🐈', '🐕', '🦉', '🦊', '🐻', '👑'];
var mem = { get: function () { try {
        return JSON.parse(localStorage.getItem('silent-night')) || {};
    }
    catch (_a) {
        return {};
    } }, set: function (o) { try {
        localStorage.setItem('silent-night', JSON.stringify(o));
    }
    catch (_a) { } } };
var me = mem.get(), V = null, got = 0, screen = 'home', needPass = false, avatar = AV[Math.floor(Math.random() * AV.length)];
var tvCode = (q.get('tv') || '').toUpperCase(), tvKey, changed = Date.now();
var savedTv = function () { try {
    return JSON.parse(localStorage.getItem('silent-night-tv')) || {};
}
catch (_a) {
    return {};
} };
if (tvCode && savedTv().room === tvCode)
    tvKey = savedTv().tv;
var isTV = /SMART-?TV|SmartHub|Tizen.*TV|Web0S|BRAVIA|GoogleTV|HbbTV|\bAFT/i.test(navigator.userAgent), wide = function () { return innerWidth >= 900; };
var base = location.origin, sound = false, spokenSeq = null, open = {}, failing = 0;
function api(body) {
    return __awaiter(this, void 0, void 0, function () {
        var r, j, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, fetch('/api/game', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ lang: lang() }, body)) })];
                case 1:
                    r = _b.sent();
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, r.json()];
                case 3:
                    j = _b.sent();
                    return [3 /*break*/, 5];
                case 4:
                    _a = _b.sent();
                    throw Object.assign(new Error(_('The game server didn’t answer. Check the connection.')), { net: true });
                case 5:
                    if (!r.ok)
                        throw Object.assign(new Error(j.error || _('Something went wrong.')), j);
                    return [2 /*return*/, j];
            }
        });
    });
}
var tt;
function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { return t.classList.remove('on'); }, 5000); }
// ---------- staying in step with the server ----------
var pollT, polling = false;
function poll() {
    return __awaiter(this, void 0, void 0, function () {
        var room, moved, j, e_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    clearTimeout(pollT);
                    if (polling)
                        return [2 /*return*/];
                    room = tvCode || me.room;
                    if (!room)
                        return [2 /*return*/];
                    polling = true;
                    moved = function () { return room !== (tvCode || me.room); };
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, api({ op: 'poll', room: room, token: tvCode ? undefined : me.token, tv: tvCode ? tvKey : undefined, v: V ? V.v : undefined })];
                case 2:
                    j = _a.sent();
                    failing = 0;
                    if (moved()) { /* switched games while this was on its way */ }
                    else if (!j.same) {
                        changed = Date.now();
                        take(j.view);
                    }
                    return [3 /*break*/, 4];
                case 3:
                    e_1 = _a.sent();
                    if (moved()) { /* old game, ignore */ }
                    else if (e_1.kicked || e_1.gone) {
                        if (!tvCode)
                            leave();
                        toast(e_1.message);
                        if (tvCode) {
                            V = null;
                            last = '';
                            app.innerHTML = "<div class=\"veil\"><h1>".concat(_('No game here'), "</h1><p>").concat(esc(e_1.message), "</p><button class=\"go\" data-do=\"open\">").concat(_('Open a new game'), "</button></div>");
                            polling = false;
                            return [2 /*return*/];
                        }
                    }
                    else if (++failing === 3)
                        toast(_('Lost touch with the game. Still trying.'));
                    return [3 /*break*/, 4];
                case 4:
                    polling = false;
                    pollT = setTimeout(poll, tvCode && Date.now() - changed > 36e5 ? 30000 : document.hidden ? 8000 : V && V.phase === 'lobby' ? 2000 : V && V.phase === 'over' ? 5000 : 1500);
                    return [2 /*return*/];
            }
        });
    });
}
function take(v) {
    if (V && V.code === v.code && v.v < V.v)
        return; // an older reply arriving late
    V = v;
    pageLang = lang();
    got = Date.now();
    render();
    if (spokenSeq !== v.seq) {
        var first = spokenSeq === null;
        spokenSeq = v.seq;
        if (!first || v.phase !== 'lobby')
            narrate();
    }
}
function send(op, extra) {
    return __awaiter(this, void 0, void 0, function () {
        var j, e_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, api(__assign(__assign(__assign({ op: op }, (tvCode ? { room: tvCode, tv: tvKey } : { room: me.room, token: me.token })), { seq: V.seq }), extra))];
                case 1:
                    j = _a.sent();
                    if (j.view)
                        take(j.view);
                    return [3 /*break*/, 3];
                case 2:
                    e_2 = _a.sent();
                    toast(e_2.net || !e_2.message ? _('That didn’t go through. Try again.') : e_2.message);
                    if (e_2.kicked && !tvCode)
                        leave();
                    render();
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    });
}
// A TV or laptop opens its own empty game and shows the QR code. A refresh goes back to the same one.
function openTv(fresh) {
    return __awaiter(this, void 0, void 0, function () {
        var o, code, key, _a, j, e_3;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    o = savedTv();
                    code = '';
                    if (!fresh && o.room && o.tv && Date.now() - o.at < 6 * 36e5) {
                        code = o.room;
                        key = o.tv;
                    }
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 4, , 5]);
                    if (!code) return [3 /*break*/, 3];
                    return [4 /*yield*/, api({ op: 'poll', room: code })];
                case 2:
                    _b.sent();
                    _b.label = 3;
                case 3: return [3 /*break*/, 5];
                case 4:
                    _a = _b.sent();
                    code = '';
                    return [3 /*break*/, 5];
                case 5:
                    _b.trys.push([5, 8, , 9]);
                    if (!!code) return [3 /*break*/, 7];
                    return [4 /*yield*/, api({ op: 'open' })];
                case 6:
                    j = _b.sent();
                    code = j.room;
                    key = j.tv;
                    _b.label = 7;
                case 7:
                    try {
                        localStorage.setItem('silent-night-tv', JSON.stringify({ room: code, tv: key, at: Date.now() }));
                    }
                    catch (_c) { }
                    tvCode = code;
                    tvKey = key;
                    V = null;
                    last = '';
                    spokenSeq = null;
                    changed = Date.now();
                    history.replaceState(null, '', '/?tv=' + code);
                    wake();
                    clearTimeout(pollT);
                    poll();
                    return [3 /*break*/, 9];
                case 8:
                    e_3 = _b.sent();
                    toast(e_3.message);
                    screen = 'home';
                    tvCode = '';
                    render();
                    return [3 /*break*/, 9];
                case 9: return [2 /*return*/];
            }
        });
    });
}
function leave() { me = {}; mem.set(me); V = null; screen = 'home'; render(); }
document.addEventListener('visibilitychange', function () { if (!document.hidden) {
    poll();
    wake();
} });
var lock;
function wake() {
    return __awaiter(this, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                if (!(me.room || tvCode)) return [3 /*break*/, 2];
                return [4 /*yield*/, navigator.wakeLock.request('screen')];
            case 1:
                lock = _b.sent();
                _b.label = 2;
            case 2: return [3 /*break*/, 4];
            case 3:
                _a = _b.sent();
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    }); });
}
// ---------- voice and sound ----------
var bell, voiceless = false, queue = [];
// Plain sound files, because older TVs can't make sounds from code. One player, one file after another.
function play(files) {
    queue = files.slice();
    if (!bell) {
        bell = new Audio();
        bell.addEventListener('ended', next);
        bell.addEventListener('error', next);
    }
    next();
}
function next() {
    var f = queue.shift();
    if (!f)
        return;
    try {
        bell.src = f;
        var p = bell.play();
        if (p && p.catch)
            p.catch(function () { });
    }
    catch (_a) { }
}
// TVs have no voice of their own, so they use the recorded narrator. Phones and laptops say the names too.
var accent = function () { return lang() === 'es' ? /^es[-_]ES/i : /^en[-_]GB/i; };
var voices = function () { try {
    return speechSynthesis.getVoices();
}
catch (_a) {
    return [];
} };
// In Spanish the device's own voice is only used if it's a Spanish one. An English voice reading Spanish is no use to anyone.
var recorded = function () { return isTV || voiceless || (lang() === 'es' && !voices().some(function (v) { return /^es/i.test(v.lang); })); };
function tell(night, clips, words) {
    play([night ? '/night.mp3' : '/day.mp3'].concat(recorded() ? clips.map(function (c) { return "/voice/".concat(lang() === 'es' ? 'es/' : '').concat(c, ".mp3"); }) : []));
    if (!recorded())
        speak(words);
}
function speak(words) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance)
        return;
    speechSynthesis.cancel();
    setTimeout(function () {
        var u = new SpeechSynthesisUtterance(words), vs = voices(), mine = function (v) { return accent().test(v.lang); };
        u.lang = lang() === 'es' ? 'es-ES' : 'en-GB';
        u.voice = vs.find(function (v) { return mine(v) && /natural|premium|enhanced|google/i.test(v.name); }) || vs.find(mine) || (lang() === 'es' && vs.find(function (v) { return /^es/i.test(v.lang); })) || null;
        u.rate = .93;
        u.pitch = .85;
        speechSynthesis.speak(u);
    }, 900);
}
function narrate() {
    if (!sound || !V || V.phase === 'lobby')
        return;
    tell(isNight(V.phase), V.say || [], V.narr);
}
function soundOn() {
    var begin = function () { if (V && V.phase !== 'lobby')
        narrate();
    else
        tell(true, ['test'], _('Good evening. Someone in this house is lying.')); };
    sound = true;
    try {
        speechSynthesis.speak(new SpeechSynthesisUtterance(' '));
    }
    catch (_a) { }
    begin();
    if (!recorded())
        setTimeout(function () { if (!voices().length && sound) {
            voiceless = true;
            begin();
        } }, 2500);
}
// ---------- pictures ----------
var WALLS = ['#a81e32', '#1d5c46', '#c98a3a', '#5a6fa8', '#7b4a6d', '#b9573a', '#3f7f86', '#8a6a4f'];
function house(p, i) {
    var e_4, _a;
    var h = [96, 118, 84, 108, 126, 90][(i * 5 + 2) % 6], top = 150 - h, gable = i % 3 !== 1, w = 64, x = 8, c = WALLS[(i * 3) % 8];
    var roof = gable ? "<path d=\"M".concat(x - 6, " ").concat(top + 4, "L40 ").concat(top - 26, "L").concat(x + w + 6, " ").concat(top + 4, "Z\" fill=\"#2b3350\"/><path d=\"M").concat(x - 7, " ").concat(top + 3, "L40 ").concat(top - 28, "L").concat(x + w + 7, " ").concat(top + 3, "L").concat(x + w, " ").concat(top + 4, "L40 ").concat(top - 17, "L").concat(x, " ").concat(top + 4, "Z\" fill=\"#fff\"/>")
        : "<path d=\"M".concat(x - 4, " ").concat(top + 4, "l8-20h").concat(w - 8, "l8 20z\" fill=\"#2b3350\"/><path d=\"M").concat(x + 1, " ").concat(top - 9, "l3-9q30-7 ").concat(w - 8, " 0l3 9q-8 5-15 0t-15 1-15 0-15-1z\" fill=\"#fff\"/>");
    var wins = '';
    var rows = h > 104 ? 2 : 1;
    for (var r = 0; r < rows; r++)
        try {
            for (var _b = (e_4 = void 0, __values([17, 47])), _c = _b.next(); !_c.done; _c = _b.next()) {
                var wx = _c.value;
                var y = top + 14 + r * 32;
                wins += "<rect class=\"win\" x=\"".concat(wx, "\" y=\"").concat(y, "\" width=\"16\" height=\"20\"/><path d=\"M").concat(wx + 8, " ").concat(y, "v20M").concat(wx, " ").concat(y + 10, "h16\" stroke=\"#14213d\" stroke-width=\"1.6\"/><path class=\"board\" d=\"M").concat(wx - 2, " ").concat(y + 2, "l20 15M").concat(wx + 18, " ").concat(y + 2, "l-20 15\" stroke=\"#8d7a63\" stroke-width=\"4\"/>");
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_4) throw e_4.error; }
        }
    return "<svg viewBox=\"0 -8 80 158\" aria-hidden=\"true\"><rect x=\"52\" y=\"".concat(top - 26, "\" width=\"9\" height=\"24\" fill=\"#2b3350\"/><rect class=\"wall\" x=\"").concat(x, "\" y=\"").concat(top, "\" width=\"").concat(w, "\" height=\"").concat(h, "\" fill=\"").concat(c, "\"/>").concat(roof).concat(wins, "<path d=\"M32 150v-22q8-9 16 0v22z\" fill=\"#14213d\"/><circle cx=\"40\" cy=\"134\" r=\"4.4\" fill=\"none\" stroke=\"#6fae84\" stroke-width=\"2.4\"/></svg>");
}
var street = function (ps, tv) { return "<div class=\"street\" ".concat(tv ? '' : 'aria-hidden="true"', ">").concat(ps.map(function (p, i) { return "<div class=\"h ".concat(p.alive ? '' : 'dark', "\">").concat(house(p, i)).concat(tv ? "<div class=\"nm\">".concat(p.avatar.replace(/[<>&"]/g, ''), " ").concat(esc(p.name), "</div><div class=\"rl\">").concat(esc(p.role || (p.alive ? '' : _('Out'))), "</div>") : '', "</div>"); }).join(''), "</div>"); };
var demo = Array.from({ length: 6 }, function () { return ({ alive: true }); });
// ---------- words ----------
var isNight = function (ph) { return ['lobby', 'reveal', 'night', 'letter'].includes(ph); };
function heading(v) {
    var t = v.settings.mode === 'traitors';
    return { lobby: v.title, reveal: _('Your secret card'), night: _('Night {n}', { n: v.round }), letter: _('A letter'), dawn: _('Morning'), mission: _('The mission'), missionresult: _('Mission over'), day: t ? (v.final ? _('Final round table') : _('The round table')) : _('Talk it over'),
        vote: _('The vote'), runoff: _('A tie'), verdict: _('The verdict'), hunter: _('One last shot'), shot: _('One last shot'), endvote: _('End it here?'), over: v.winner === 'jester' ? _('The Jester wins') : v.winner === 'evil' ? _({ werewolf: 'Werewolves win', mafia: 'Mafia win', traitors: 'Traitors win' }[v.settings.mode]) : _({ werewolf: 'The village wins', mafia: 'The town wins', traitors: 'The Faithful win' }[v.settings.mode]) }[v.phase];
}
var nm = function (id) { var p = V.players.find(function (x) { return x.id === id; }); return p ? p.name : _('Nobody'); };
function voteList(v) {
    if (!v.votes || !v.votes.length)
        return '';
    var by = {};
    v.votes.forEach(function (x) { return (by[x.to] = by[x.to] || []).push(nm(x.from)); });
    return "<ul class=\"votes\">".concat(Object.entries(by).sort(function (a, b) { return b[1].length - a[1].length; }).map(function (_a) {
        var _b = __read(_a, 2), k = _b[0], f = _b[1];
        return "<li><b>".concat(esc(nm(k)), ": ").concat(f.length, "</b><span class=\"soft\">").concat(esc(f.join(', ')), "</span></li>");
    }).join(''), "</ul>");
}
var waiting = function (v) { if (v.phase === 'reveal') {
    var a = v.players.filter(function (p) { return p.done !== null; });
    return _('{a} of {b} have seen their card', { a: a.filter(function (p) { return p.done; }).length, b: a.length });
} var w = v.players.filter(function (p) { return p.done === false; }); return w.length && !['day', 'dawn', 'verdict', 'missionresult', 'shot'].includes(v.phase) ? _('Waiting for {who}', { who: w.length > 5 ? _('{n} people', { n: w.length }) : w.map(function (p) { return p.name; }).join(', ') }) : ''; };
var readyCount = function (v) { var a = v.players.filter(function (p) { return p.done !== null; }); return ['day'].includes(v.phase) ? _('{a} of {b} ready to vote', { a: a.filter(function (p) { return p.done; }).length, b: a.length }) : ''; };
var timer = function () { return "<span class=\"time\" data-time></span>"; };
function drawTime() {
    var el = $('[data-time]');
    if (!el || !V)
        return;
    if (V.paused) {
        el.textContent = _('Paused');
        el.className = 'time';
        return;
    }
    if (V.left == null) {
        el.textContent = '';
        el.className = 'time';
        return;
    }
    var s = Math.max(0, Math.ceil((V.left - (Date.now() - got)) / 1000));
    el.textContent = "".concat(Math.floor(s / 60), ":").concat(String(s % 60).padStart(2, '0'));
    el.className = 'time' + (s <= 10 ? ' low' : '');
}
setInterval(drawTime, 250);
// ---------- screens ----------
function home() {
    var code = q.get('g') || '';
    if (screen === 'home' && !code)
        return "<div class=\"phone\"><main><div style=\"height:4vh\"></div><h1 style=\"font-size:clamp(70px,23vw,120px)\">".concat(_('Silent Night'), "</h1>\n    <p class=\"narr\">").concat(_('Werewolves, Mafia and Traitors for the whole family. Someone in this house is lying.'), "</p>\n    <div class=\"stack\">").concat(wide() ? "<button class=\"go\" data-do=\"open\">".concat(_('Use this as the big screen'), "</button><button class=\"plain\" data-do=\"join\">").concat(_('Join a game'), "</button>") : "<button class=\"go\" data-do=\"join\">".concat(_('Join a game'), "</button>"), "<button class=\"plain\" data-do=\"new\">").concat(_('Start a new game'), "</button>").concat(wide() ? '' : "<button class=\"plain\" data-do=\"tv\">".concat(_('Show a game on this screen'), "</button>"), "</div>").concat(langPick(pageLang), "<p class=\"ver soft\">").concat(_('Version {v}', { v: VERSION }), "</p></main>").concat(street(demo), "</div>");
    if (screen === 'tv')
        return "<div class=\"phone\"><main><h1>".concat(_('Show on this screen'), "</h1><p>").concat(_('For a TV or laptop everyone can see. It shows the story and reads it aloud. It never shows secrets.'), "</p>\n    <form data-form=\"tv\"><label>").concat(_('Game code'), "<input class=\"code\" type=\"text\" name=\"room\" maxlength=\"4\" autocomplete=\"off\" autocapitalize=\"characters\" required></label><button class=\"go\">").concat(_('Show the game'), "</button></form><button class=\"link\" data-do=\"home\">").concat(_('Back'), "</button></main>").concat(street(demo), "</div>");
    var nw = screen === 'new';
    return "<div class=\"phone\"><main><h1>".concat(nw ? _('New game') : _('Join the game'), "</h1>\n    <form data-form=\"").concat(nw ? 'create' : 'enter', "\">\n    ").concat(nw ? '' : "<label>".concat(_('Game code'), "<input class=\"code\" type=\"text\" name=\"room\" maxlength=\"4\" value=\"").concat(esc(code), "\" autocomplete=\"off\" autocapitalize=\"characters\" required></label>"), "\n    <label>").concat(_('Your name'), "<input type=\"text\" name=\"name\" maxlength=\"14\" autocomplete=\"off\" required></label>\n    <label>").concat(_('Choose a 4-digit PIN'), "<input type=\"text\" name=\"pin\" inputmode=\"numeric\" pattern=\"[0-9]{4}\" maxlength=\"4\" autocomplete=\"off\" required></label>\n    <p class=\"soft\" style=\"margin-top:-8px\">").concat(_("You'll need your name and PIN to get back in if you swap phones. Don't use your bank PIN."), "</p>\n    <div role=\"group\" aria-label=\"").concat(_('Pick a picture'), "\" class=\"avatars\">").concat(AV.map(function (a) { return "<button type=\"button\" data-av=\"".concat(a, "\" aria-pressed=\"").concat(a === avatar, "\">").concat(a, "</button>"); }).join(''), "</div>\n    ").concat(nw && needPass ? "<label>".concat(_('Family password'), "<input type=\"password\" name=\"password\" required></label>") : '', "\n    <button class=\"go\">").concat(nw ? _('Create the game') : _('Join'), "</button></form>\n    <button class=\"link\" data-do=\"home\">").concat(_('Back'), "</button></main>").concat(street(demo), "</div>");
}
var sw = function (k, t, s) { return "<div class=\"set\"><span>".concat(t, "<small>").concat(s, "</small></span><button class=\"sw\" role=\"switch\" aria-checked=\"").concat(!!V.settings[k], "\" aria-label=\"").concat(esc(t), "\" data-set=\"").concat(k, "\"></button></div>"); };
var stepper = function (k, label, sub, text) { return "<div class=\"set\"><span>".concat(label, "<small>").concat(sub, "</small></span><span class=\"step\"><button data-step=\"").concat(k, "\" data-by=\"-1\" aria-label=\"").concat(_('Less'), "\">\u2212</button><b>").concat(text, "</b><button data-step=\"").concat(k, "\" data-by=\"1\" aria-label=\"").concat(_('More'), "\">+</button></span></div>"); };
// The chosen language belongs to the game, so everyone playing sees the same one.
var langPick = function (now) { return "<div class=\"langs\" role=\"group\" aria-label=\"".concat(_('Language'), "\">").concat([['en', 'English'], ['es', 'Español']].map(function (_a) {
    var _b = __read(_a, 2), k = _b[0], l = _b[1];
    return "<button lang=\"".concat(k, "\" data-lang=\"").concat(k, "\" aria-pressed=\"").concat(now === k, "\">").concat(l, "</button>");
}).join(''), "</div>"); };
var PACES = ['brisk', 'normal', 'relaxed', 'none'];
var RULES = {
    werewolf: 'Each night the Werewolves pick a victim. Each day everyone votes someone out. The village wins by getting rid of every Werewolf.',
    mafia: 'The same game in sharper suits. The Mafia strike at night, and the town votes by day.',
    traitors: 'Traitors murder by night. By day there’s a quiz mission for coins and a secret shield, then the round table. If any Traitor reaches the end, the Traitors win.'
};
function lobby(v) {
    var st = v.settings, h = v.me.host, n = v.players.length, t = st.mode === 'traitors';
    return "<h1>".concat(h ? _('Your game') : _('You’re in'), "</h1>\n  <p class=\"narr\">").concat(_('Join at {site} with the code {code}', { site: "<b>".concat(esc(base.replace(/^https?:\/\//, '')), "</b>"), code: "<b style=\"letter-spacing:.12em\">".concat(v.code, "</b>") }), "</p>\n  ").concat(h ? "<div class=\"stack\"><button class=\"plain\" data-do=\"share\">".concat(_('Send the link'), "</button>").concat(wide() ? "<a class=\"plain\" href=\"/?tv=".concat(v.code, "\" target=\"_blank\" rel=\"noopener\">").concat(_('Open the big screen'), "</a>") : '', "</div>\n  ").concat(v.hasTv ? '' : "<p class=\"soft\">".concat(_('To show this game on a TV or laptop, open the same address there. If it shows a different code, choose {b} and enter {code}.', { b: "<b>".concat(_('Show a different game'), "</b>"), code: v.code }), "</p>"), "\n  <h2>").concat(_('Which game?'), "</h2><div class=\"modes\">").concat(games().map(function (_a) {
        var _b = __read(_a, 2), k = _b[0], l = _b[1];
        return "<button data-mode=\"".concat(k, "\" aria-pressed=\"").concat(st.mode === k, "\">").concat(l, "</button>");
    }).join(''), "</div>") : "<h2>".concat(v.title, "</h2>"), "\n  <p>").concat(_(RULES[st.mode]), "</p>\n  ").concat(h ? "<details data-keep=\"set\"><summary>".concat(_('Game settings'), "</summary>\n    <div class=\"set\"><span>").concat(_('Language'), "<small>").concat(_('For everyone in this game'), "</small></span>").concat(langPick(st.lang || 'en'), "</div>\n    ").concat(stepper('evil', v.names.evil, _('{a} suggested for {b} players', { a: v.suggested, b: Math.max(4, n) }), st.evil || _('Auto')), "\n    ").concat(t ? '' : sw('seer', v.names.seer, _('Checks one person each night')) + sw('doctor', v.names.doctor, _('Protects one person each night')) + sw('hunter', v.names.hunter, _('Takes someone down with them')) + sw('jester', v.names.jester, _('Wins by getting voted out')), "\n    ").concat(stepper('talk', _('Talking time'), _('You can all skip ahead when ready'), st.talk + ' min'), "\n    ").concat(stepper('pace', _('Other timers'), _('Voting, night and so on'), _({ brisk: 'Brisk', normal: 'Normal', relaxed: 'Relaxed', none: 'Off' }[st.pace])), "\n    ").concat(sw('gentle', _('Peaceful first night'), _('Nobody is out before they’ve played')), "\n    ").concat(sw('reveal', _('Reveal identities'), _('Show who someone was when they go')), "\n    ").concat(sw('ghosts', _('Let the dead see everything'), _('Turn off if they can’t keep a secret')), "\n  </details>") : '', "\n  <h2>").concat(n === 1 ? _('1 player') : _('{n} players', { n: n }), "</h2>\n  <ul class=\"people\">").concat(v.players.map(function (p) { return "<li><i>".concat(esc(p.avatar), "</i>").concat(esc(p.name), "<span class=\"end\">").concat(p.id === v.hostId ? _('Host') : h ? "<button class=\"link\" data-mk=\"".concat(p.id, "\">").concat(_('Make host'), "</button> &nbsp; <button class=\"link\" data-kick=\"").concat(p.id, "\">").concat(_('Remove'), "</button>") : '', "</span></li>"); }).join(''), "</ul>\n  ").concat(h ? "<button class=\"go\" data-host=\"start\" ".concat(n < 4 ? 'disabled' : '', ">").concat(n < 4 ? _('Need {n} more to start', { n: 4 - n }) : _('Start the game'), "</button>") : "<p class=\"note\">".concat(_(v.hasTv ? 'Waiting for {name} to start, or anyone can press Start on the big screen.' : 'Waiting for {name} to start.', { name: esc(nm(v.hostId)) }), "</p>"));
}
function card(v) {
    var c = v.me.card;
    if (!c)
        return '';
    return "<button class=\"card\" data-card aria-label=\"".concat(_('Your secret card. Press and hold to look.'), "\"><span class=\"back\">").concat(_('Hold to see your card'), "</span>\n  <span class=\"face ").concat(c.evil ? 'evil' : '', "\" style=\"flex-direction:column\"><span class=\"big\" style=\"display:block\">").concat(esc(c.role), "</span><p>").concat(esc(c.blurb), "</p>\n  ").concat(c.mates.length ? "<p><b>".concat(_('With you:'), "</b> ").concat(esc(c.mates.join(', ')), "</p>") : '').concat(c.shield ? "<p><b>".concat(_('You hold the shield. You can’t be murdered tonight.'), "</b></p>") : '', "\n  ").concat(c.notes.length ? "<ul>".concat(c.notes.map(function (n) { return "<li>".concat(esc(n), "</li>"); }).join(''), "</ul>") : '', "</span></button>");
}
function promptUI(v) {
    var p = v.me.prompt;
    if (!p)
        return '';
    if (p.kind === 'ready')
        return "<button class=\"go\" data-ready ".concat(p.picked ? 'disabled' : '', ">").concat(p.picked ? _('Waiting for the others') : p.label, "</button>");
    var head = p.title && p.title !== heading(v) ? "<h2>".concat(esc(p.title), "</h2>") : '';
    if (p.kind === 'choice')
        return "".concat(head, "<p>").concat(esc(p.text), "</p><div class=\"stack\">").concat(p.options.map(function (_a) {
            var _b = __read(_a, 2), k = _b[0], l = _b[1];
            return "<button class=\"pick\" data-choice=\"".concat(k, "\" aria-pressed=\"").concat(p.picked === k, "\"><span>").concat(l, "</span></button>");
        }).join(''), "</div>");
    if (p.kind === 'quiz') {
        if (p.n >= p.qs.length)
            return "<p class=\"note\">".concat(_('All five answered. Waiting for the others.'), "</p>");
        var x = p.qs[p.n];
        return "<p class=\"soft\">".concat(_('Question {a} of {b}', { a: p.n + 1, b: p.qs.length }), "</p><h2 style=\"line-height:1.05\">").concat(esc(x.q), "</h2><div class=\"stack\">").concat(x.opts.map(function (o, i) { return "<button class=\"pick\" data-ans=\"".concat(i, "\"><span>").concat(esc(o), "</span></button>"); }).join(''), "</div>");
    }
    var rec = p.sw ? "<div class=\"set\"><span>".concat(esc(p.sw.t), "<small>").concat(esc(p.sw.s), "</small></span><button class=\"sw\" role=\"switch\" aria-label=\"").concat(esc(p.sw.t), "\" aria-checked=\"").concat(!!recruitOn, "\" data-recruit></button></div>") : '';
    return "".concat(head).concat(p.text ? "<p class=\"".concat(p.night ? 'ask' : '', "\">").concat(esc(p.text), "</p>") : '', "\n  <div class=\"picks\">").concat((p.show || p.targets).map(function (id) { var x = v.players.find(function (y) { return y.id === id; }); return "<button class=\"pick\" data-pick=\"".concat(id, "\" aria-pressed=\"").concat(p.picked === id, "\"><i>").concat(esc(x.avatar), "</i><span>").concat(esc(x.name), "</span></button>"); }).join(''), "\n  ").concat(p.none ? "<button class=\"pick\" data-pick=\"none\" aria-pressed=\"".concat(p.picked === 'none', "\"><span>").concat(p.none, "</span></button>") : '', "</div>\n  ").concat(p.night ? "<p class=\"soft status\">".concat(esc(p.status), "</p>").concat(rec) : p.picked ? "<p class=\"soft\">".concat(_('Chosen. You can change your mind until everyone is done.'), "</p>") : '');
}
var recruitOn = false, recSeq = null;
function hostUI(v) {
    var over = v.phase === 'over', out = [];
    if (v.me.host)
        out.push(over || v.phase === 'lobby' ? '' : "<details data-keep=\"host\"><summary>".concat(_('Host controls'), "</summary>\n    <div class=\"row\"><button class=\"plain\" data-host=\"pause\">").concat(v.paused ? _('Resume') : _('Pause'), "</button>").concat(v.left != null ? "<button class=\"plain\" data-host=\"more\">".concat(_('Add a minute'), "</button>") : '', "<button class=\"plain\" data-host=\"skip\">").concat(_('Move on'), "</button></div>\n    <p class=\"soft\">").concat(_('Move on skips anyone who hasn’t chosen.'), "</p>\n    <ul class=\"people\">").concat(v.players.filter(function (p) { return p.id !== v.me.id; }).map(function (p) { return "<li>".concat(esc(p.name), "<span class=\"end\">").concat(p.alive ? "<button class=\"link\" data-kick=\"".concat(p.id, "\">").concat(_('Remove'), "</button> &nbsp; ") : '', "<button class=\"link\" data-mk=\"").concat(p.id, "\">").concat(_('Make host'), "</button></span></li>"); }).join(''), "</ul>\n    <button class=\"plain\" data-host=\"lobby\">").concat(_('Abandon this game'), "</button></details>"));
    out.push("<details data-keep=\"menu\"><summary>".concat(_('This phone'), "</summary><div class=\"row\"><button class=\"plain\" data-do=\"sound\">").concat(sound ? _('Stop reading aloud') : _('Read the story aloud'), "</button><button class=\"plain\" data-do=\"leave\">").concat(_('Switch player'), "</button></div><p class=\"soft\">").concat(_('Sharing a phone? Switch player, then log in with the next person’s name and PIN.'), "</p>").concat(v.phase === 'lobby' ? '' : "<button class=\"plain\" data-do=\"other\">".concat(_('Join a different game'), "</button>"), "</details>"));
    return out.join('');
}
function phone(v) {
    var me_ = v.players.find(function (p) { return p.id === v.me.id; }), over = v.phase === 'over';
    var body = v.phase === 'lobby' ? lobby(v) : "<h1>".concat(esc(heading(v)), "</h1><p class=\"narr\">").concat(esc(v.narr), "</p>\n    ").concat(!me_.alive && !over ? "<p class=\"note\">".concat(v.me.ghost ? _('You’re out, so you can see everyone’s identity below. Not a word.') : _('You’re out. Not a word to the living.'), "</p>") : '', "\n    ").concat(over ? '' : card(v)).concat(promptUI(v), "\n    ").concat(v.paused ? "<p class=\"note\">".concat(_('The game is paused.'), "</p>") : '', "\n    ").concat(v.quiz ? "<ul class=\"votes\">".concat(v.quiz.map(function (x) { return "<li><span>".concat(esc(x.q), "</span><b>").concat(esc(x.a), "</b><span class=\"soft\">").concat(_('{a} of {b} got it', { a: x.right, b: x.of }), "</span></li>"); }).join(''), "</ul>") : '', "\n    ").concat(voteList(v), "\n    <p class=\"soft\">").concat(esc(waiting(v) || readyCount(v)), "</p>\n    ").concat(over ? (v.me.host ? "<button class=\"go\" data-host=\"lobby\">".concat(_('Play again'), "</button>") : "<p class=\"soft\">".concat(v.hasTv ? _('Press Play again on the big screen for another game.') : _('The host can start another game.'), "</p>")) + (v.awards.length ? "<ul class=\"votes\">".concat(v.awards.map(function (a) { return "<li><b>".concat(a[0], ": ").concat(esc(a[1]), "</b><span class=\"soft\">").concat(a[2], "</span></li>"); }).join(''), "</ul>") : '') : '', "\n    <ul class=\"people\">").concat(v.players.map(function (p) { return "<li><i>".concat(esc(p.avatar), "</i><span class=\"").concat(p.alive ? '' : 'out', "\">").concat(esc(p.name), "</span><span class=\"end\">").concat(esc(p.role || (p.alive ? '' : _('Out'))), "</span></li>"); }).join(''), "</ul>");
    return "<div class=\"phone\"><header>".concat(v.phase === 'lobby' ? "<span class=\"ver soft\">".concat(_('Version {v}', { v: VERSION }), "</span><button class=\"link\" data-do=\"other\">").concat(_('Join a different game'), "</button>") : "<span>".concat(esc(me_.avatar + ' ' + me_.name), "</span>"), "<span").concat(v.phase === 'lobby' ? ' hidden' : '', ">").concat(v.settings.mode === 'traitors' && v.pot ? _('{n} coins', { n: v.pot }) + ' &nbsp; ' : '').concat(timer(), "</span></header><main>").concat(body).concat(hostUI(v), "<p class=\"ver soft\">").concat(_('Silent Night version {v}', { v: VERSION }), "</p></main>").concat(street(v.players), "</div>");
}
var qrFor = '', qrSvg = '';
function qr(url) { if (qrFor !== url) {
    var c = qrcode(0, 'M');
    c.addData(url);
    c.make();
    qrSvg = c.createSvgTag({ scalable: true, margin: 0 });
    qrFor = url;
} return qrSvg; }
var tvReady = false;
var games = function () { return [['werewolf', _('Werewolves')], ['mafia', _('Mafia')], ['traitors', _('Traitors')]]; };
function tvLine(v) {
    var n = v.players.length, st = v.settings;
    if (!n)
        return _('The first person to join is the host.');
    var host = "".concat(_('{name} is the host.', { name: esc(nm(v.hostId)) })).concat(v.tv && n > 1 ? " <button class=\"link\" data-nexthost>".concat(_('Change host'), "</button>") : '');
    if (n < 4)
        return "".concat(_('{n} here so far. You need at least 4.', { n: n }), " ").concat(host);
    var evil = st.evil || v.suggested, extra = st.mode === 'traitors' ? [] : ['seer', 'doctor', 'hunter', 'jester'].filter(function (k) { return st[k]; }).map(function (k) { return v.names[k]; });
    return "".concat(_('{n} players', { n: n }), ": ").concat([evil + ' ' + (evil === 1 ? v.names.evilOne : v.names.evil)].concat(extra).join(', '), ". ").concat(host);
}
function tv(v) {
    var lob = v.phase === 'lobby', link = "".concat(base, "/?g=").concat(v.code);
    var main = lob ? "<div class=\"lob\"><h1>".concat(v.players.length && !v.tv ? esc(v.title) : _('Join the game'), "</h1><p class=\"narr\">").concat(_('Scan with your phone, or go to {site} and enter', { site: "<br><b>".concat(esc(base.replace(/^https?:\/\//, '')), "</b>") }), "</p><p class=\"code4\">").concat(v.code, "</p>").concat(v.tv ? "<div class=\"tvgo\"><div class=\"modes\">".concat(games().map(function (_a) {
        var _b = __read(_a, 2), k = _b[0], l = _b[1];
        return "<button data-mode=\"".concat(k, "\" aria-pressed=\"").concat(v.settings.mode === k, "\">").concat(l, "</button>");
    }).join(''), "</div><button class=\"go\" data-host=\"start\" ").concat(v.players.length < 4 ? 'disabled' : '', ">").concat(v.players.length < 4 ? _('Need {n} more', { n: 4 - v.players.length }) : _('Start'), "</button></div>") : '', "\n    <p class=\"wait\">").concat(tvLine(v), " <button class=\"link\" data-do=\"other\">").concat(_('Show a different game'), "</button></p></div><div class=\"join\"><div class=\"qr\">").concat(qr(link), "</div></div>")
        : "<div><h1>".concat(esc(heading(v)), "</h1><p class=\"narr\">").concat(esc(v.narr), "</p><p class=\"wait\">").concat(esc(waiting(v) || readyCount(v)), "</p>").concat(v.tv && v.phase === 'over' ? "<button class=\"go again\" data-host=\"lobby\">".concat(_('Play again'), "</button>") : '', "</div>").concat(voteList(v)).concat(v.quiz ? "<ul class=\"votes\">".concat(v.quiz.map(function (x) { return "<li><span class=\"soft\">".concat(esc(x.q), "</span><b>").concat(esc(x.a), "</b></li>"); }).join(''), "</ul>") : '').concat(v.awards && v.awards.length ? "<ul class=\"votes\">".concat(v.awards.map(function (a) { return "<li><b>".concat(a[0], ": ").concat(esc(a[1]), "</b><span class=\"soft\">").concat(a[2], "</span></li>"); }).join(''), "</ul>") : '');
    return "<div class=\"tv ".concat(v.players.length > 12 ? 'crowd' : '', "\"><header><span>").concat(lob ? _('Silent Night') : "".concat(_('Game {code}', { code: v.code })).concat(v.settings.mode === 'traitors' ? " &nbsp; ".concat(_('Pot: {n} coins', { n: v.pot })) : ''), "</span><span class=\"right\">").concat(lob && v.tv ? langPick(v.settings.lang || 'en') : '').concat(tvReady && !lob ? '' : "<button class=\"plain\" data-do=\"tvstart\">".concat(tvReady ? _('Test sound') : _('Turn on sound'), "</button>")).concat(v.tv && !lob && v.phase !== 'over' ? "<button class=\"plain\" data-host=\"pause\">".concat(v.paused ? _('Resume') : _('Pause'), "</button>") : '').concat(timer(), "</span></header><main>").concat(main, "</main>").concat(street(v.players, true), "<p class=\"ver tvver\">").concat(_('Version {v}', { v: VERSION }), "</p></div>");
}
var last = '';
function render() {
    document.body.className = !V || isNight(V.phase) ? 'night' : 'day';
    document.documentElement.lang = lang() === 'es' ? 'es-ES' : 'en-GB';
    document.title = _('Silent Night');
    var theme = $('meta[name=theme-color]');
    theme.content = document.body.className === 'day' ? '#cddfeb' : '#14213d';
    if (V && recSeq !== V.seq) {
        recSeq = V.seq;
        recruitOn = false;
    }
    var html = V ? (tvCode ? tv(V) : phone(V)) : tvCode ? '' : home();
    if (html === last)
        return drawTime();
    var newPage = !last || (V && render.seq !== V.seq), peek = $('.card.open'), f = document.activeElement, fk = f && f !== document.body && Array.from(f.attributes).find(function (a) { return a.name.startsWith('data-') && a.name !== 'data-card'; });
    var y = scrollY;
    last = html;
    render.seq = V && V.seq;
    app.innerHTML = html;
    app.querySelectorAll('details[data-keep]').forEach(function (d) { d.open = !!open[d.dataset.keep]; d.addEventListener('toggle', function () { open[d.dataset.keep] = d.open; }); });
    if (peek && !newPage && $('.card'))
        $('.card').classList.add('open');
    if (fk && !newPage) {
        var e = __spreadArray([], __read(app.querySelectorAll("[".concat(fk.name, "]"))), false).find(function (e) { return e.getAttribute(fk.name) === fk.value && (!f.dataset.by || f.dataset.by === e.dataset.by); });
        if (e)
            e.focus({ preventScroll: true });
    }
    scrollTo(0, newPage ? 0 : y);
    drawTime();
}
// ---------- taps ----------
app.addEventListener('submit', function (e) { return __awaiter(void 0, void 0, void 0, function () {
    var f, d, kind, btn, j, err_1, l;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                e.preventDefault();
                f = e.target, d = Array.from(f.elements).reduce(function (o, x) { if (x.name)
                    o[x.name] = x.value; return o; }, {}), kind = f.dataset.form, btn = f.querySelector('.go');
                if (kind === 'tv') {
                    location.href = '/?tv=' + encodeURIComponent(d.room.toUpperCase());
                    return [2 /*return*/];
                }
                btn.disabled = true;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, api(__assign(__assign({ op: kind }, d), { avatar: avatar }))];
            case 2:
                j = _a.sent();
                me = { room: j.room, token: j.token };
                mem.set(me);
                V = null;
                spokenSeq = null;
                history.replaceState(null, '', '/');
                q.delete('g');
                wake();
                clearTimeout(pollT);
                poll();
                return [3 /*break*/, 4];
            case 3:
                err_1 = _a.sent();
                btn.disabled = false;
                toast(err_1.message);
                if (err_1.needPassword && !needPass) {
                    needPass = true;
                    l = document.createElement('label');
                    l.innerHTML = _('Family password') + '<input type="password" name="password" required>';
                    btn.parentNode.insertBefore(l, btn);
                    l.lastChild.focus();
                }
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
app.addEventListener('click', function (e) { return __awaiter(void 0, void 0, void 0, function () {
    var b, d, a, t, by, s, val, ps, i, c, url_1;
    var _a, _b;
    return __generator(this, function (_c) {
        b = e.target.closest('button');
        if (!b || b.disabled)
            return [2 /*return*/];
        d = b.dataset;
        if (d.av) {
            avatar = d.av;
            app.querySelectorAll('[data-av]').forEach(function (x) { return x.setAttribute('aria-pressed', x.dataset.av === avatar); });
            return [2 /*return*/];
        }
        if (d.pick && V.me.prompt.night && !V.me.prompt.targets.includes(d.pick)) {
            a = $('.ask');
            if (a)
                a.textContent = _('Pick someone else.');
            last = '';
            return [2 /*return*/];
        }
        if (d.pick) {
            b.setAttribute('aria-pressed', 'true');
            return [2 /*return*/, send('act', { target: d.pick, recruit: recruitOn })];
        }
        if (d.choice)
            return [2 /*return*/, send('act', { choice: d.choice })];
        if ('ready' in d) {
            b.disabled = true;
            return [2 /*return*/, send('act', {})];
        }
        if (d.ans) {
            app.querySelectorAll('[data-ans]').forEach(function (x) { x.disabled = true; });
            b.setAttribute('aria-pressed', 'true');
            last = '';
            return [2 /*return*/, send('act', { q: V.me.prompt.n, a: +d.ans })];
        }
        if ('recruit' in d) {
            recruitOn = !recruitOn;
            t = V.me.prompt.picked;
            return [2 /*return*/, t ? send('act', { target: t, recruit: recruitOn }).then(render) : render()];
        }
        if (d.lang) {
            if (V)
                return [2 /*return*/, send('host', { do: 'settings', set: { lang: d.lang } })];
            pageLang = d.lang;
            return [2 /*return*/, render()];
        }
        if (d.mode)
            return [2 /*return*/, send('host', { do: 'settings', set: { mode: d.mode } })];
        if (d.set)
            return [2 /*return*/, send('host', { do: 'settings', set: (_a = {}, _a[d.set] = !V.settings[d.set], _a) })];
        if (d.step) {
            by = +d.by, s = V.settings;
            val = d.step === 'pace' ? PACES[Math.min(3, Math.max(0, PACES.indexOf(s.pace) + by))] : d.step === 'talk' ? Math.min(15, Math.max(1, s.talk + by)) : Math.min(8, Math.max(0, s.evil + by));
            return [2 /*return*/, send('host', { do: 'settings', set: (_b = {}, _b[d.step] = val, _b) })];
        }
        if ('nexthost' in d) {
            ps = V.players, i = ps.findIndex(function (p) { return p.id === V.hostId; });
            return [2 /*return*/, send('host', { do: 'sethost', id: ps[(i + 1) % ps.length].id })];
        }
        if (d.kick) {
            if (confirm(_('Remove {name} from the game?', { name: nm(d.kick) })))
                send('host', { do: 'remove', id: d.kick });
            return [2 /*return*/];
        }
        if (d.mk) {
            if (confirm(_('Make {name} the host?', { name: nm(d.mk) })))
                send('host', { do: 'sethost', id: d.mk });
            return [2 /*return*/];
        }
        if (d.host) {
            if (d.host === 'lobby' && V.phase !== 'over' && !confirm(_('Abandon this game and go back to the start?')))
                return [2 /*return*/];
            return [2 /*return*/, send('host', { do: d.host })];
        }
        switch (d.do) {
            case 'join':
            case 'new':
            case 'tv':
                screen = d.do;
                render();
                break;
            case 'home':
                screen = 'home';
                q.delete('g');
                history.replaceState(null, '', '/');
                render();
                break;
            case 'leave':
                if (confirm(_('Log out on this phone? You can log back in with your name and PIN.'))) {
                    c = me.room;
                    me = {};
                    mem.set(me);
                    V = null;
                    q.set('g', c);
                    screen = 'join';
                    render();
                }
                break;
            case 'sound':
                if (sound) {
                    sound = false;
                    queue = [];
                    if (bell)
                        bell.pause();
                    try {
                        speechSynthesis.cancel();
                    }
                    catch (_d) { }
                }
                else
                    soundOn();
                render();
                break;
            case 'share': {
                url_1 = "".concat(base, "/?g=").concat(V.code);
                if (navigator.share)
                    navigator.share({ title: _('Silent Night'), text: _('Join the game'), url: url_1 }).catch(function () { });
                else if (navigator.clipboard)
                    navigator.clipboard.writeText(url_1).then(function () { return toast(_('Link copied.')); }, function () { return toast(url_1); });
                else
                    toast(url_1);
                break;
            }
            case 'open':
                openTv(b.closest('.veil'));
                break;
            case 'other':
                if (!tvCode) {
                    if (!confirm(V.phase === 'lobby' ? _('Leave this game and join a different one?') : _('Join a different game? You can come back to this one with your name and PIN.')))
                        return [2 /*return*/];
                    api({ op: 'leave', room: me.room, token: me.token }).catch(function () { });
                    clearTimeout(pollT);
                    me = {};
                    mem.set(me);
                    V = null;
                    q.delete('g');
                    screen = 'join';
                    render();
                    break;
                }
                clearTimeout(pollT);
                tvCode = '';
                V = null;
                screen = 'tv';
                history.replaceState(null, '', '/');
                render();
                break;
            case 'tvstart':
                tvReady = true;
                wake();
                soundOn();
                try {
                    document.documentElement.requestFullscreen().catch(function () { });
                }
                catch (_e) { }
                last = '';
                render();
                break;
        }
        return [2 /*return*/];
    });
}); });
// The secret card shows only while a finger (or key) is on it.
var cover = function () { var c = $('.card.open'); if (c)
    c.classList.remove('open'); };
app.addEventListener(window.PointerEvent ? 'pointerdown' : 'ontouchstart' in window ? 'touchstart' : 'mousedown', function (e) { var c = e.target.closest('.card'); if (c)
    c.classList.add('open'); });
['pointerup', 'pointercancel', 'touchend', 'touchcancel', 'mouseup', 'blur'].forEach(function (n) { return window.addEventListener(n, cover); });
app.addEventListener('contextmenu', function (e) { if (e.target.closest('.card'))
    e.preventDefault(); });
app.addEventListener('keydown', function (e) { if (e.target.closest('.card') && (e.key === ' ' || e.key === 'Enter')) {
    e.preventDefault();
    e.target.closest('.card').classList.add('open');
} });
window.addEventListener('keyup', cover);
(function () { return __awaiter(void 0, void 0, void 0, function () {
    var g, _a, outdated, j, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (!q.get('g')) return [3 /*break*/, 4];
                g = q.get('g').toUpperCase();
                if (me.room !== g) {
                    me = {};
                }
                screen = 'join';
                _c.label = 1;
            case 1:
                _c.trys.push([1, 3, , 4]);
                return [4 /*yield*/, Promise.race([api({ op: 'poll', room: g }).then(function (j) { pageLang = j.view.settings.lang || 'en'; }), new Promise(function (ok) { return setTimeout(ok, 2500); })])];
            case 2:
                _c.sent();
                return [3 /*break*/, 4];
            case 3:
                _a = _c.sent();
                return [3 /*break*/, 4];
            case 4:
                outdated = tvCode && savedTv().room === tvCode && !savedTv().tv;
                if (!(outdated || (isTV && !tvCode && !q.get('g') && !me.room))) return [3 /*break*/, 6];
                tvCode = '';
                return [4 /*yield*/, openTv()];
            case 5:
                _c.sent();
                return [3 /*break*/, 7];
            case 6:
                render();
                _c.label = 7;
            case 7:
                if (!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return [3 /*break*/, 12];
                _c.label = 8;
            case 8:
                _c.trys.push([8, 11, , 12]);
                return [4 /*yield*/, fetch('/api/lan')];
            case 9: return [4 /*yield*/, (_c.sent()).json()];
            case 10:
                j = _c.sent();
                if (j.url)
                    base = j.url;
                return [3 /*break*/, 12];
            case 11:
                _b = _c.sent();
                return [3 /*break*/, 12];
            case 12:
                poll();
                wake();
                return [2 /*return*/];
        }
    });
}); })();
