# Silent Night

Werewolves, Mafia and Traitors for the family. Everyone plays on their own phone, and the app is the narrator.

## Put it on Vercel (free account, about 10 minutes)

1. Sign in at vercel.com, go to **vercel.com/drop** and drop in `silent-night.zip`. Name the project and select **Deploy**.
2. Open the project, go to **Storage**, and add **Upstash for Redis** (the free plan is fine). Connect it to this project. This is where games are kept.
3. Redeploy so the project picks up the storage: **Deployments**, the menu beside the latest one, **Redeploy**.
4. Open the project's main address (`your-project.vercel.app`) and start a game. Share that address, not the longer one with random letters in it, which asks people to log in to Vercel.

Optional: under **Settings > Environment Variables**, add `FAMILY_PASSWORD` and redeploy. Only people who know it can start new games. Joining still needs just the game code.

## Or run it on a laptop

1. Install Node.js (version 20 or newer) from nodejs.org.
2. Unzip this folder, open a terminal in it and run `node laptop.js`.
3. Open the address it prints. Phones must be on the same wifi. If they can't connect, allow Node through the laptop's firewall. Guest wifi often blocks this too.

## Playing

- **With a TV:** open the site in the TV's browser. It opens a game and shows a QR code. On a laptop, select **Use this as the big screen**.
- The TV that opened the game has buttons to choose the game, start, pause and play again.
- The first person to scan the code is the host. Their phone has the detailed settings and controls, and they play like everyone else. Pass the job on with **Make host** on the phone, or **Change host** on the TV.
- Select **Turn on sound** on the big screen to hear the story. No secrets appear on it.
- **Without a TV:** select **Start a new game** on a phone and send the link round.
- Everyone chooses a name and PIN. The same name and PIN gets them back in on any phone.
- At night everyone's phone keeps asking questions until the timer runs out, so nobody can tell who has a special role. Keep tapping, keep a straight face and keep your screen to yourself.
- 4 players minimum, 24 maximum. It's best with 7 or more.
- **Language:** choose English or Español on the big screen before starting, or in **Game settings** on the host's phone. Everyone in the game sees the same language.
- Sharing a phone: **This phone > Switch player**.
- If someone wanders off, the host has **Pause**, **Move on** and **Remove** under **Host controls**.

Games are deleted after two days without play on Vercel.

## Versions

The version number is at the bottom left of the big screen, on the home page, and at the top and bottom of a phone's screen before a game (just the bottom during one).

- **2.1** Spanish (from Spain), chosen per game on the TV or the host's phone. Covers the screens, the quiz and the narrator.
- **2.0** Phones can switch to a different game, and show the version number at the top before a game starts.
- **1.9** The TV can choose the game, start, pause and play again. The host can be changed before the game starts.
- **1.8** Nobody can work out roles from who is tapping. Nights run on a timer, everyone taps throughout, and everyone checks their card each morning.
- **1.7** Recorded narrator on TVs, which have no voice of their own.
- **1.6** Colours stay right when a phone browser forces dark mode. Clearer steps for showing a game on a TV.
- **1.5** Shows the version number.
- **1.4** Chime works on older TVs. Test sound button.
- **1.3** Works on older TVs.
- **1.2** The TV opens its own game and shows a QR code.
- **1.1** First version.

Narrator recordings: Kokoro text-to-speech (Apache 2.0) in English, Piper's es_ES davefx voice (CC0) in Spanish. The lines are in `src/voice.json` and `src/voice-es.json`.

QR code library: Kazuhiko Arase (MIT). Fonts: Grenze Gotisch and Alegreya Sans (SIL Open Font License).
