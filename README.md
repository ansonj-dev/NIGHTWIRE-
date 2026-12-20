# NIGHTWIRE // LAST LINE IN THE CITY

Extract this ZIP and open `dist/index.html`. Start by dragging a numbered ticket to its extension. Sound starts on a click or keypress. Mobile browsers should open the hosted URL.

## Play

Patch 18 calls in one minute. Every three successes raises the multiplier up to x5. Save callers before their patience runs out. The jacks shuffle with 40 and 20 seconds remaining. Add numbers on scrambled tickets. Check Archive after the shift for both sides of all saved conversations.

- **Solo:** drag, tap both ends or press 1–5 then A/S/D/F/G.
- **2P Local:** split your keyboard. One partner opens a call with 1–5, the other connects A/S/D/F/G. One shared cable.
- **Online:** choose Co-op and Invite. Open the copied link directly on other devices. First selection starts the clock. Up to four operators. Open a cable and have someone else complete it for 100 extra points. To finish a teammate's cable, click the right extension with no open line of your own. Tap the middle to release your selection. Keep the host tab active. How To > Leave Room exits. In online play the clock continues during menus.

## Private LAN test

With Node 20+ run:

```sh
node LAN.cjs
```

Open `http://localhost:8044` in your browser, choose Host LAN then Invite. Paste in another tab. For other devices, start with your computer's LAN IP instead of localhost on a trusted Wi-Fi network. Stop with Ctrl+C. This convenience server is only for private testing.

## Publishing

The included client config uses iuiu's demo sandbox. Never publish against that ID. Run the following from the unzipped project directory with Node 20+:

```sh
npx @iuiu-game/cli@0.3.4 login
npx @iuiu-game/cli@0.3.4 create "Nightwire" --genre arcade --ui-mode custom --features multiplayer,leaderboards,auth --no-auto-inject-sdk
node prepare.cjs
npx @iuiu-game/cli@0.3.4 verify
npx @iuiu-game/cli@0.3.4 publish --distribute all --dry-run
```

If using an existing project replace the create command with `npx @iuiu-game/cli@0.3.4 init --project YOUR_PROJECT_ID`.

`prepare.cjs` reads only public settings into `dist/config.js` and restores the listing. Do not bundle private credentials or `.env` files. When ready to make the game public:

```sh
npx @iuiu-game/cli@0.3.4 publish --distribute all
```

Check the live game in two browsers, test invite, relay, rematch and global score. The host submits one team score per online shift using an iuiu signed run token. The demo and offline versions use local scores only. Check [the iuiu jam](https://11i.xyz/jam) and the iuiu-jam tag. Use the generated itch.io package for the jam and enable HTML browser play. Do not upload this whole project as the HTML build. One main entry per GitHub account counts toward the split. A live iuiu feature and three genuine Stars from distinct GitHub accounts are required for cash eligibility. Deadline Dec 20, 2026, 12:00 UTC. [iuiu AI Multiplayer Jam](https://itch.io/jam/iuiu-ai-multiplayer-jam-1)

## Assets

Original AI-assisted code, conversations, hand-coded cityscape, console and synthesized telephone sounds. Original instrumental music generated with ElevenLabs Music v2, `dist/night.mp3`, generation Td3ZluunngZSggS3ErpG. Check your plan's usage rights before public distribution. Barlow Condensed and IBM Plex Mono (OFL, licenses attached). iuiu SDK 0.1.4 (MIT, usagiryu). LAN server includes ws (MIT, attached).
