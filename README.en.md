# 🔫 Last Shell · 最后一发

[中文](README.md) | **English** | [日本語](README.ja.md)

> **One shotgun. One demon. Your life on the table.**
>
> A turn-based, bet-your-life roguelite for the browser: you and twelve demons, each with its own mechanic, take turns firing the same shotgun — and you survive on items, relics and nerve until the last shell. One HTML file, playable in a mobile browser.

<p align="center"><img src="docs/shots_en.png" width="860" alt="Last Shell screenshots: main menu, duel, manga intro, route"></p>

**▶ Play online:** https://maciejay0.github.io/last-shell/web/
(Offline: download [`web/index.html`](web/index.html) together with the `vo/` folder next to it and open `index.html` in a browser)

Current version: **v85** · see [CHANGELOG.md](CHANGELOG.md)

## 🎬 30-second trailer

<p align="center"><a href="https://maciejay0.github.io/last-shell/docs/promo.mp4"><img src="docs/promo_preview.gif" width="270" alt="Last Shell trailer preview: shooting a demon, the special demons, the execution page"></a></p>
<p align="center"><b><a href="https://maciejay0.github.io/last-shell/docs/promo.mp4">▶ Watch the full trailer (with sound)</a></b> · <a href="docs/promo.mp4">Download mp4</a> · <a href="docs/promo_cover.jpg">Cover image</a></p>
<p align="center"><sub>The trailer is in Chinese; the game itself switches between 中文 / English / 日本語.</sub></p>

---

## 📖 How it plays

> You wake at a card table with no idea how you got here. On the table: a shotgun, and a note — *"Want out? Win."*
>
> (This prologue plays the first time you start a campaign; you can skip it, and replay it from Settings.)

You and a demon take turns with one shotgun. Each load tells everyone how many live and blank shells there are, but not their order. On your turn you may use items, then shoot the demon or yourself:
- shoot yourself with a blank and you keep the turn;
- a live shell costs the target HP.

Whoever drops the other to 0 HP wins. Around that, a run is a roguelite campaign:
- five duels in a row, each demon drawn at random from 14, with your HP carried over;
- between duels you pick a route, take relics and meet encounters, building your own style;
- clear stage 5 while cursed and a hidden sixth stage (the true ending) opens.

## ✨ Features

### Twelve demons, twelve ways to play
Every demon has its own 3D model, a passive, a half-HP **rage**, a **signature mechanic** that changes how you play, its own manga intro and execution page, voiced lines and QTE attack.

| Demon | Signature mechanic |
| :--- | :--- |
| 🔪 The Headsman Butcher | Chopping block: the first live shell of every load does +1, whoever it hits |
| 🎲 The Desperate Gambler | Side bet: bet on the first shell before each load — win items and soul chips, or lose 1 HP and an item |
| 🩺 The Crow-Faced Doctor | Plague shell: one live shell per load is poisoned; cigarettes or pills cure it |
| ♟️ The Endgame Tactician | Battle plan: announces the item it will use next turn, and on every second load can pull it from its sleeve |
| ⚰️ The Death-Knell Digger | Grave bell: when the countdown ends, the earth caves in on whoever acts next |
| 🏺 The Specimen Collector | Display case: hit the curio with a live shell to take it, or it keeps it |
| ⛪ The Father Confessor | Confession: two statements a load, one true; name it before the booth shuts and he bleeds, name wrong and you do (new in v66) |
| 🕷️ The Ceiling Crawler | The corridor: it has no gun and crawls at you along floor or ceiling; live shells where it is, blanks where it isn't (new in v67) |
| 🎭 The Marionette Twins | Double act: two lives taking turns, you pick the target; when one falls the other picks her up again (new in v68) |
| 🍽️ The Bottomless Glutton | Cooking: nobody shoots; feed him shells and items until the dish blows up in his belly (new in v75) |
| ⚖️ The Heart Weigher | The scale: nobody shoots; you each sit on a pan, the heavier side falls, and your items count (new in v76) |
| ✒️ The Last-Page Writer | The script: he writes the next scenes, you edit them, then all of it happens in order (new in v77) |
| 🃏 The Midnight Dealer | Copies your relics; in rage it fires two events at once and announces a new rule |
| 🪞 The Mirror Double | Copies your relics and gets every item you get |
| 👁 The Pale Monarch (hidden stage 6) | Every live shell it fires is a random special shell; it never misses |

### Roguelite building
- **Talents, fates and gun mods:** pick one of each at the start; every one has a cost.
- **60 relics in 7 schools:** firepower, intel, luck, survival, control, demolition, martyrdom — 2- and 4-piece set bonuses; demolition and martyrdom each have their own starting talent.
- **Routes:** hard fight, merchant, clinic, elite, unknown — always at least one option without a fight.
- **Soul chips and encounters:** leftovers become chips to spend at the merchant, the back-room table, the smith, the curse altar and more.
- **Demon memory:** your most obvious habit gets punished by the next demon.

### Every shot is a decision
- **Damage preview:** the fire buttons show how much a live shell will do; hold for the full formula.
- **10 items in 4 tiers:** saw, cuffs, magnifier, inverter, phone, jammer, mirror, beer, cigarettes, expired pills.
- **One event per stage:** golden shell, overheat, time bomb, thieves, payback and more — it changes when the stage does.
- **Special shells:** explosive, piercing, freezing, poison, cursed.
- **Courage meter and demon pacts** reward shooting yourself.
- **Table games:** mid-duel, the demon puts the gun down and deals you a game. Each of the twelve has its own (Sic Bo, find the vial, rock-paper-scissors, short straw, high-low, 21 and more) and they also play big-or-small, coin toss and odd-or-even. From stage 3 you can't refuse, and losing costs what that demon cares about — HP, a relic, a curse…

### QTE mini-games
Table events on your turn, demon attacks on theirs: 15 short mini-games, from shell catching and lock picking to knife hopping, shell games, tug of war, card memory and mirror tracking. Before each one you see what perfect, success and fail bring, and you can refuse any of them for a small price — though the Gambler, the Dealer and a few others may raise the stakes instead. A QTE never takes you to 0 HP. You can make them lenient or automatic in Settings, or practise them in Collection → Codex → Mini-games.

### Presentation and voice
- Each demon enters, and is executed, on its own Japanese-style manga page (executions new in v78); during duels demons gesture, handle items and flinch when hit.
- Demon lines are voiced in Chinese, English and Japanese, one voice per demon with its own effects (the Butcher's growl, the Doctor whispering through the mask, the Tactician's machine edge, the Pale Monarch's thin choir…). The voices were generated with Gemini TTS.
- Each demon's duel has its own score that tightens as things get dangerous; music, effects and voice have separate volume sliders.
- A door cinematic on victory, short scenes on the route and in the clinic.

### Collection and modes
- Codex, 51 achievements, gun skins, table cloths, item effects.
- Daily run, 6 rule challenges, stats and replays of recent duels.
- Easy, Normal, Hard and a Twisted mode; new players can switch systems on one by one.

### Any screen
Portrait and landscape phone, tablet and desktop layouts; keyboard or gamepad play on desktop; installable to the home screen and playable offline; a power-saving mode. Interface in 中文, English and 日本語.

## 🛠️ Tech
- **Plain JavaScript, HTML and CSS, no dependencies.** Art, sound effects and music are generated in code; the voice lines are pre-generated audio (`web/vo/`).
- **A home-made Canvas 2D 3D renderer:** flat shading, point lights, fog, depth sorting; demons have two-bone arms that gesture and hold props.
- **Web Audio:** procedural sound effects, a synthesized demon voice (used where there is no recording), and a live effect chain on the recordings.
- **Workflow:** sources in `web/src/`, `web/build.sh` joins them into the single file `web/index.html`.
- **Tests:** damage resolution is a pure module (`web/src/rules.js`) with unit tests; balance is checked with large bot simulations (currently about 47% wins on Normal and 18% on Hard — for bots, not people).
- **Voice tools:** `web/tools/vo/` exports the lines, generates them with Gemini TTS, cuts them by pauses and syllables, and packs them.

## 🚀 Run it
```bash
git clone https://github.com/maciejay0/last-shell.git
# open web/index.html in a browser (voices need http, e.g. python3 -m http.server)
```
Rebuild after editing sources:
```bash
cd web && ./build.sh
```


## 📁 Layout
| Path | Contents |
| :--- | :--- |
| `web/` | **Current web version v85**: `index.html`, `src/` sources, `vo/` voices, `tools/` |
| `archive/godot-prototype/` | Early Godot prototype |
| `archive/early-web-devlog/` | Early web builds, design notes, assets |

---

*Gameplay inspired by Mike Klubnika's "Buckshot Roulette". This project is not affiliated with the original game or its publisher.*

License: [MIT](LICENSE)
