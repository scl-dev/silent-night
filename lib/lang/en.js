'use strict';
// Everything the server says, in English. es.js has the same entries.
const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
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
const role = (m, r) => r === 'evil' ? MODES[m].evil[0] : r === 'good' ? MODES[m].good[0] : MODES[m][r];
const evils = m => MODES[m].evil[1].replace('The ', '');
const inEvil = m => m === 'mafia' ? 'in the Mafia' : an(MODES[m].evil[0]);

module.exports = {
  quiz: require('../quiz'),
  title: m => MODES[m].title, role, evils,
  recruited: ' (recruited)', gone: ' (out)',
  reveal: (m, n) => `Welcome to the ${MODES[m].place}. There ${n === 1 ? 'is one ' + role(m, 'evil') : 'are ' + n + ' ' + evils(m)} among you. Look at your secret card, and don't let anyone see it.`,
  night: (m, quiet) => `Night falls on the ${MODES[m].place}. Everyone, answer the questions on your phone until time runs out. Keep a straight face.` + (quiet ? ' Nobody will be harmed tonight.' : ''),
  endvote: 'If you believe every Traitor has gone, vote to end the game. If anyone wants to banish again, you go back to the round table.',
  final: n => `Only ${n} of you remain. There are no more murders, and from now on nobody's identity is revealed. If a single Traitor is left at the end, the Traitors win.`,
  talk: m => m === 'traitors' ? 'Gather at the round table. Who among you is a Traitor?' : `The ${MODES[m].place} gathers. Talk it over. Who do you suspect?`,
  mission: "Time for today's mission. Five questions, on your own phone, no conferring. Every right answer adds a chocolate coin to the pot, and the best score secretly wins a shield for tonight.",
  over(m, who, names, pot, jester) {
    const t = m === 'traitors';
    return (who === 'jester' ? `${jester} was the Jester, and being voted out was the plan all along. ${jester} wins!` : who === 'evil' ? `${MODES[m].evil[1]} win!` : `${MODES[m].good[1]} win${t ? '' : 's'}!`)
      + (t && pot ? ` They win ${pot} chocolate coin${pot === 1 ? '' : 's'}.` : '') + ' '
      + (names.length === 1 ? `${names[0]} was the ${role(m, 'evil')}.` : `${list(names)} were ${MODES[m].evil[1].replace('The ', 'the ')}.`);
  },
  was: (m, r) => ` They were ${r === 'good' && m === 'traitors' ? role(m, r) : an(role(m, r))}.`,
  kill: (m, k, name) => `Morning. ${name} ${MODES[m].kills[k]}`,
  check: ' Everyone, look at your secret card.',
  seerNote: (r, m, name, evil) => `Night ${r}: ${name} ${evil ? 'is' : 'is not'} ${inEvil(m)}.`,
  doctorNote: (r, name) => `Night ${r}: you protected ${name}.`,
  evilNote: (r, name) => `Night ${r}: you chose ${name}.`,
  idleNote: (r, name) => `Night ${r}: you suspected ${name}.`,
  shieldNote: r => `Night ${r}: they came for you, and your shield held.`,
  letterNote: r => `Night ${r}: you accepted the letter. You are now a Traitor.`,
  letter: 'A letter is being slipped under a door. Everyone, check your phone.',
  dawnQuiet: 'Morning. Everyone slept soundly, and everyone is still here. It will not last.',
  dawnNone: 'Morning. Against all odds, nobody died in the night.',
  dawnLetter: 'Morning. Nobody was murdered. But a letter was sent in the night, and somebody here knows what it said.',
  missionResult: (n, pot, shield) => `You earned ${n} chocolate coin${n === 1 ? '' : 's'}. The pot now holds ${pot}. ` + (shield ? 'One of you has won a shield, and is safe from murder tonight. Check your secret card.' : 'Nobody won the shield.'),
  tie: names => `It's a tie between ${list(names)}. Vote again, between them only.`,
  revote: 'One of the tied players has left, so vote again.',
  verdictNone: 'The votes are in, and nobody goes. Sleep well.',
  fate: 'Tied again, so fate decides. ',
  out: (m, name) => `${name} has been ${MODES[m].out}.`,
  secret: ' Their identity stays secret for now.',
  hunter: (m, name) => `But ${name} was the ${role(m, 'hunter')}, and gets one last shot. Who are they taking with them?`,
  shot: (name, target) => `${name} takes ${target} down with them.`,
  spared: name => `${name} lowers their aim and spares you all.`,
  vote: 'Time to vote. Choose on your phone. Every vote will be shown to everyone.',
  again: 'Somebody still smells a rat. Back to the round table for another banishment.',
  blurb: (m, r) => {
    const t = m === 'traitors', place = MODES[m].place;
    return {
      evil: t ? 'Each night you murder one of the Faithful. Lie, blend in, and still be here at the end.' : `Each night you choose a victim. You win once you make up half of the ${place}.`,
      good: t ? 'Find the Traitors and banish them before the end.' : `You have no special power. Work out who the ${evils(m)} are and vote them out.`,
      seer: `Each night, pick one person and learn whether they are ${inEvil(m)}. The answer appears on this card in the morning.`,
      doctor: 'Each night, pick one person to protect. You can choose yourself, but not the same person two nights running.',
      hunter: 'If you are killed or voted out, you get one last shot and can take someone with you.',
      jester: `You only win if the ${place} votes you out. Act suspicious, but not too suspicious.`
    }[r];
  },
  // The first is asked first. The rest go round until the night ends.
  asks: ['Who do you suspect most?', 'Who would you suspect next?', 'Who do you trust most?', 'Who is the best liar here?', 'Who has been too quiet?', 'Who will be voted out next?', 'Who would you want on your side?'],
  p: {
    choose: 'Choose someone', last: 'The last name you tap is the one that counts.', private: 'Your answers stay private.',
    sure: 'I feel sure about this', sureSub: 'Just for you. Nobody else sees it.', letter: 'Send a letter instead', letterSub: 'Invite, don’t murder. One chance only.',
    noChoice: 'no choice yet', evilQuiet: 'Who would you go for? Nobody dies tonight.', evilMany: 'Who should die? Try to agree.', evilOne: 'Who should die tonight?',
    seer: 'Whose true nature do you want to know?', doctor: 'Who do you want to protect?',
    letterYou: 'The letter is for you', letterYouText: 'The last Traitor wants you to join them. Accept, and you become a Traitor and win or lose with them. Refuse, and you stay Faithful.', accept: 'Accept', refuse: 'Refuse',
    letterNo: 'No letter for you', letterNoText: 'Somebody else is reading an invitation right now. Tap either button, and take your time over it, so that nobody can tell it was not you.', phew: 'Phew', shame: 'What a shame',
    mission: 'Mission', banish: 'Who do you banish?', vote: 'Who gets your vote?', nobody: 'Nobody', again: 'Vote again', againText: 'Only the tied players are in the running.',
    shot: 'Your last shot', shotText: 'Who are you taking with you?', end: 'End it here?', endText: 'The game only ends if everyone agrees.', endYes: 'End the game', endNo: 'Banish again',
    seen: "I've seen my card", ready: 'Ready to vote', go: 'Continue'
  },
  nose: ['Best nose for trouble', (a, b) => `right on ${a} of ${b} night-time hunches`],
  accused: ['Most accused', n => `${n} vote${n === 1 ? '' : 's'} against`],
  err: {
    name: 'Enter your name.', pin: 'Your PIN needs to be 4 digits.', locked: 'Too many wrong PINs. Wait a minute and try again.',
    taken: name => `Someone called ${name} is already in this game and that isn't their PIN. If you're new, pick a different name.`,
    started: 'This game has already started. If you were playing, use the same name and PIN as before.', full: 'This game is full (24 players).',
    few: 'You need at least 4 players.', tooEvil: (m, e, n) => `${e} ${evils(m)} is too many for ${n} players.`, roles: 'There are more special roles than players. Turn one off.',
    paused: 'The game is paused.', target: "You can't choose them.", host: 'Only the host can do that.', settings: 'Settings can only change before the game starts.',
    hostStays: "The host can't be removed. Make someone else host first.",
    fpStart: 'Enter the family password to start a new game.', fpWrong: "That isn't the family password.", fpFirst: 'You’re first in, so you’ll be the host. Enter the family password to start.',
    code: 'The game code is 4 letters. It’s on the big screen or the host’s phone.', gone: code => `There's no game with the code ${code}. Check it and try again.`,
    kicked: 'You are no longer in this game.', save: 'Something went wrong saving that. Try again.'
  }
};
