'use strict';
// Everything the server says, in Spanish from Spain. Phones talk to one person (tú), the big screen to everyone (vosotros).
// Players' names don't tell us their gender, so sentences about them avoid it.
const list = a => {
  if (a.length < 2) return a.join('');
  const z = a[a.length - 1];
  return a.slice(0, -1).join(', ') + (/^h?[ií](?![aeou])/i.test(z) ? ' e ' : ' y ') + z;
};
const MODES = {
  werewolf: { title: 'Hombres lobo', evil: 'Hombre lobo', evils: 'Hombres lobo', good: 'Aldeano', seer: 'Vidente', doctor: 'Curandero', hunter: 'Cazador', jester: 'Bufón' },
  mafia: { title: 'Mafia', evil: 'Mafioso', evils: 'Mafiosos', good: 'Ciudadano', seer: 'Detective', doctor: 'Médico', hunter: 'Pistolero', jester: 'Bufón' },
  traitors: { title: 'Traidores', evil: 'Traidor', evils: 'Traidores', good: 'Fiel' }
};
const KILLS = {
  werewolf: [n => `De ${n} solo han aparecido las zapatillas, en mitad de la nieve.`, n => `${n} salió a ver cómo estaban los renos y no volvió.`, n => `${n} abrió la puerta a un coro de villancicos. No era un coro.`, n => `${n} desapareció en la oscuridad con medio polvorón en la mano.`],
  mafia: [n => `${n} duerme con los langostinos.`, n => `${n} apareció con la cara hundida en el roscón.`, n => `${n} mordió un turrón que no era turrón.`, n => `${n} apareció debajo del árbol, con papel de regalo y un lazo.`],
  traitors: [n => `${n} no ha bajado a desayunar.`, n => `Han asesinado a ${n} delante del pavo.`, n => `${n} ha brindado con la copa equivocada.`, n => `${n} ha dejado una silla vacía y media tostada.`]
};
const WELCOME = { werewolf: 'Os damos la bienvenida a la aldea.', mafia: 'Os damos la bienvenida a la ciudad.', traitors: 'Os damos la bienvenida al castillo.' };
const NIGHT = { werewolf: 'Cae la noche sobre la aldea.', mafia: 'Cae la noche sobre la ciudad.', traitors: 'Cae la noche sobre el castillo.' };
const role = (m, r) => MODES[m][r];
const evils = m => MODES[m].evils;
const isEvil = (m, evil) => (evil ? 'es' : 'no es') + (m === 'mafia' ? ' de la Mafia' : m === 'traitors' ? ' un traidor' : ' un hombre lobo');
const coins = n => n === 1 ? '1 moneda de chocolate' : `${n} monedas de chocolate`;

module.exports = {
  quiz: require('../quiz-es'),
  title: m => MODES[m].title, role, evils,
  recruited: ' (por carta)', gone: ' (fuera)',
  reveal: (m, n) => `${WELCOME[m]} ${n === 1 ? 'Hay un ' + role(m, 'evil').toLowerCase() : `Hay ${n} ${evils(m).toLowerCase()}`} entre vosotros. Mirad vuestra carta secreta y que no la vea nadie.`,
  night: (m, quiet) => `${NIGHT[m]} Contestad a las preguntas del móvil hasta que se acabe el tiempo. Y poned cara de póquer.` + (quiet ? ' Esta noche nadie sufrirá ningún daño.' : ''),
  endvote: 'Si creéis que ya no quedan traidores, votad para terminar la partida. Si alguien quiere otra expulsión, volveréis a la mesa redonda.',
  final: n => `Solo quedáis ${n}. Se acabaron los asesinatos y, a partir de ahora, no se revela la identidad de nadie. Si al final queda un solo traidor, ganan los traidores.`,
  talk: m => m === 'traitors' ? 'Sentaos a la mesa redonda. ¿Quién de vosotros es un traidor?' : `${m === 'mafia' ? 'La ciudad' : 'La aldea'} se reúne. Habladlo entre todos. ¿De quién sospecháis?`,
  mission: 'Es la hora de la misión de hoy. Cinco preguntas, cada cual en su móvil y sin soplar. Cada acierto añade una moneda de chocolate al bote, y quien más acierte ganará en secreto un escudo para esta noche.',
  over(m, who, names, pot, jester) {
    const t = m === 'traitors';
    return (who === 'jester' ? `${jester} tenía la carta de Bufón, y que votarais su nombre era justo lo que quería. ¡Gana ${jester}!`
      : { werewolf: { evil: '¡Ganan los hombres lobo!', good: '¡Gana la aldea!' }, mafia: { evil: '¡Gana la Mafia!', good: '¡Gana la ciudad!' }, traitors: { evil: '¡Ganan los traidores!', good: '¡Ganan los fieles!' } }[m][who])
      + (t && pot ? ` Se llevan ${coins(pot)}.` : '') + ' '
      + (names.length === 1 ? { werewolf: `El hombre lobo era ${names[0]}.`, mafia: `La Mafia era cosa de ${names[0]}.`, traitors: `El traidor era ${names[0]}.` }[m]
        : { werewolf: `Los hombres lobo eran ${list(names)}.`, mafia: `La Mafia eran ${list(names)}.`, traitors: `Los traidores eran ${list(names)}.` }[m]);
  },
  was: (m, r) => ` Su carta decía: ${role(m, r)}.`,
  kill: (m, k, name) => `Buenos días. ${KILLS[m][k](name)}`,
  check: ' Mirad todos vuestra carta secreta.',
  seerNote: (r, m, name, evil) => `Noche ${r}: ${name} ${isEvil(m, evil)}.`,
  doctorNote: (r, name) => `Noche ${r}: protegiste a ${name}.`,
  evilNote: (r, name) => `Noche ${r}: elegiste a ${name}.`,
  idleNote: (r, name) => `Noche ${r}: sospechaste de ${name}.`,
  shieldNote: r => `Noche ${r}: fueron a por ti, y tu escudo aguantó.`,
  letterNote: r => `Noche ${r}: aceptaste la carta. Ahora estás con los traidores.`,
  letter: 'Alguien está pasando una carta por debajo de una puerta. Mirad todos el móvil.',
  dawnQuiet: 'Buenos días. Habéis dormido a pierna suelta y no falta nadie. No durará.',
  dawnNone: 'Buenos días. Contra todo pronóstico, esta noche no ha muerto nadie.',
  dawnLetter: 'Buenos días. No ha habido ningún asesinato. Pero esta noche se ha enviado una carta, y aquí hay alguien que sabe lo que decía.',
  missionResult: (n, pot, shield) => `Habéis ganado ${coins(n)}. En el bote hay ${pot}. ` + (shield ? 'Alguien ha ganado un escudo, y esta noche no podrán asesinarle. Mirad vuestra carta secreta.' : 'Nadie ha ganado el escudo.'),
  tie: names => `Hay empate entre ${list(names)}. Votad otra vez, solo entre estos nombres.`,
  revote: 'Alguien del empate ha dejado la partida, así que hay que votar otra vez.',
  verdictNone: 'Ya están los votos, y no se va nadie. Que durmáis bien.',
  fate: 'Otro empate, así que decide el destino. ',
  out: (m, name) => ({ werewolf: `La aldea ha expulsado a ${name}.`, mafia: `La ciudad ha echado a ${name}.`, traitors: `La mesa redonda ha expulsado a ${name}.` }[m]),
  secret: ' De momento, su identidad queda en secreto.',
  hunter: (m, name) => `Pero ${name} tenía la carta de ${role(m, 'hunter')}, y le queda un último disparo. ¿A quién se lleva por delante?`,
  shot: (name, target) => `${name} se lleva por delante a ${target}.`,
  spared: name => `${name} baja el arma y os perdona la vida a todos.`,
  vote: 'Hora de votar. Elegid en el móvil. Después, todo el mundo verá quién ha votado a quién.',
  again: 'A alguien todavía le huele a chamusquina. Volved a la mesa redonda para otra expulsión.',
  blurb: (m, r) => {
    const t = m === 'traitors', place = m === 'mafia' ? 'la ciudad' : 'la aldea';
    return {
      evil: t ? 'Cada noche asesináis a uno de los fieles. Miente, disimula y aguanta hasta el final.' : `Cada noche eliges a una víctima. Ganas cuando los tuyos sean la mitad de ${place}.`,
      good: t ? 'Descubre a los traidores y expúlsalos antes del final.' : `No tienes ningún poder especial. Averigua quiénes son los ${evils(m).toLowerCase()} y vota para echarlos.`,
      seer: `Cada noche, elige a una persona y sabrás si ${m === 'mafia' ? 'es de la Mafia' : 'es un hombre lobo'}. La respuesta aparece en esta carta por la mañana.`,
      doctor: 'Cada noche, elige a quién proteger. Puedes protegerte a ti, pero no a la misma persona dos noches seguidas.',
      hunter: 'Si te matan o te echan, te queda un último disparo y puedes llevarte a alguien por delante.',
      jester: `Solo ganas si ${place} vota para echarte. Levanta sospechas, pero sin pasarte.`
    }[r];
  },
  asks: ['¿De quién sospechas más?', '¿De quién sospecharías después?', '¿En quién confías más?', '¿Quién miente mejor aquí?', '¿Quién está hablando poco?', '¿A quién echarán ahora?', '¿A quién querrías de tu lado?'],
  p: {
    choose: 'Elige a alguien', last: 'Cuenta el último nombre que toques.', private: 'Nadie verá tus respuestas.',
    sure: 'Lo tengo claro', sureSub: 'Solo para ti. No lo ve nadie más.', letter: 'Mejor enviar una carta', letterSub: 'Invitar en vez de asesinar. Solo una vez.',
    noChoice: 'aún sin elegir', evilQuiet: '¿A por quién irías? Hoy no muere nadie.', evilMany: '¿Quién debe morir? Poneos de acuerdo.', evilOne: '¿Quién debe morir esta noche?',
    seer: '¿De quién quieres saber la verdad?', doctor: '¿A quién quieres proteger?',
    letterYou: 'La carta es para ti', letterYouText: 'El último traidor quiere que te unas a su bando. Si aceptas, te conviertes en traidor y ganaréis o perderéis juntos. Si la rechazas, sigues con los fieles.', accept: 'Aceptar', refuse: 'Rechazar',
    letterNo: 'No hay carta para ti', letterNoText: 'Alguien está leyendo una invitación ahora mismo. Toca cualquiera de los botones, y tómate tu tiempo, para que nadie note que no eras tú.', phew: 'Menos mal', shame: 'Qué pena',
    mission: 'Misión', banish: '¿A quién expulsas?', vote: '¿A quién votas?', nobody: 'A nadie', again: 'Vota otra vez', againText: 'Solo entre los nombres del empate.',
    shot: 'Tu último disparo', shotText: '¿A quién te llevas por delante?', end: '¿Lo dejamos aquí?', endText: 'La partida solo termina si todos estáis de acuerdo.', endYes: 'Terminar', endNo: 'Otra expulsión',
    seen: 'Ya he visto mi carta', ready: 'Quiero votar ya', go: 'Continuar'
  },
  nose: ['El mejor olfato', (a, b) => `acertó ${a} de ${b} corazonadas nocturnas`],
  accused: ['Quien más sospechas levantó', n => n === 1 ? '1 voto en contra' : `${n} votos en contra`],
  err: {
    name: 'Escribe tu nombre.', pin: 'El PIN tiene que tener 4 cifras.', locked: 'Demasiados PIN incorrectos. Espera un minuto y vuelve a intentarlo.',
    taken: name => `En esta partida ya hay alguien que se llama ${name}, y ese no es su PIN. Si acabas de llegar, elige otro nombre.`,
    started: 'La partida ya ha empezado. Si estabas jugando, usa el mismo nombre y el mismo PIN de antes.', full: 'La partida está completa (24 jugadores).',
    few: 'Hacen falta al menos 4 jugadores.', tooEvil: (m, e, n) => `${e} ${evils(m).toLowerCase()} son demasiados para ${n} jugadores.`, roles: 'Hay más personajes especiales que jugadores. Quita alguno.',
    paused: 'La partida está en pausa.', target: 'No puedes elegir a esa persona.', host: 'Eso solo puede hacerlo quien está al mando.', settings: 'Los ajustes solo se pueden cambiar antes de empezar.',
    hostStays: 'No se puede quitar a quien está al mando. Pasa antes el mando a otra persona.',
    fpStart: 'Escribe la contraseña familiar para crear una partida.', fpWrong: 'Esa no es la contraseña familiar.', fpFirst: 'Eres la primera persona en entrar, así que estarás al mando. Escribe la contraseña familiar para empezar.',
    code: 'El código de la partida son 4 letras. Está en la pantalla grande o en el móvil de quien está al mando.', gone: code => `No hay ninguna partida con el código ${code}. Revísalo y vuelve a intentarlo.`,
    kicked: 'Ya no estás en esta partida.', save: 'No se ha podido guardar. Inténtalo otra vez.'
  }
};
