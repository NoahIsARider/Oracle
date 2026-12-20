# Oracle

**A turn-based tarot board game about fate, will, and the cost of choosing.**

Oracle is a small complete game. You draw a Fate card, pick two companions, and walk them through four acts of Greek tragedy. Every act ends with a question the gods will not answer for you.

<img src="docs/screens/title.png" alt="Oracle title screen" width="100%">

## Download

[**Oracle 2.4.0 for Windows**](https://github.com/NoahIsARider/Oracle/releases/latest) is one portable executable. Download it, run it, keep it anywhere. No installer and no account.

The same game runs in a browser through the Vite dev server. See [Running it](#running-it).

## What 2.4 adds

[**Dreamcatcher · 捕梦网**](#dreamcatcher--捕梦网) brings 71 film-inspired costumes to all 49 character cards. Each has a Chinese vignette and a side-by-side preview.

## What 2.3 adds

- **The classic arcana.** The old tarot deck, painted in the same hand as the rest: twenty two major arcana, I to XXII, from The Magician to The Fool.
- **A fuller minor arcana.** Twenty three more signs join the six that were already there. The suit runs to twenty nine cards, and every one of them answers upright and reversed in the oracle reading.
- **A louder archive.** One hundred and twenty four cards in all: the two character casts, the twenty two classic arcana, the twenty nine minor arcana, and the twenty four Ancient Echoes of the DLC.

<img src="docs/screens/classic-arcana-sheet.png" alt="The twenty two classic arcana, I The Magician to XXII The Fool" width="100%">

The classic arcana, I to XXII, every card in frame: the old deck the world never stopped copying.

<img src="docs/screens/deck-classic-arcana.png" alt="The classic arcana in the archive, The Magician to The Fool" width="100%">

The classic arcana in the archive, on the same frame and the same cartouche as the rest of the deck.

<img src="docs/screens/minor-arcana-sheet.png" alt="The twenty nine minor arcana" width="100%">

The minor arcana, twenty nine signs of the everyday: will, bond, truth and keeping.

## What 2.2 adds

- **The Ancient Echoes, a DLC for the oracle deck.** Twenty four minor arcana cards of a power older than the gods: the twelve lights the gods were born beneath, and the twelve signs the sky turns through.
- **They answer in the same reading.** With the DLC switched on under the question, the draw grows from fifty five cards to seventy nine. Every echo can arrive upright or reversed, and each voice has its own answer.
- **Their own room in the archive.** The archive gains a section for the echoes, and each card opens to show what it says upright and what it says when it turns.
- **A fair shuffle.** The deck used to be ordered by a comparison sort with a random comparator, which over-drew the head of the list and under-drew its tail, exactly where the new echoes sit. The draw now uses a Fisher-Yates shuffle, so every card has the same chance of arriving.

<img src="docs/screens/deck-echoes.png" alt="The Ancient Echoes, twenty four cards in the archive" width="100%">

The Ancient Echoes at the end of the archive: the twelve lights, I to XII, and the twelve signs.

<img src="docs/screens/echo-detail.png" alt="An echo card opened in the archive, upright and reversed" width="100%">

One echo card opened. Both voices are printed beside the card.

## What 2.1 adds

- **A second cast of twenty four.** The deck grows from twenty five cards to forty nine, drawn from the house below and the roads above it: the night's household, the dead who owe a debt, the maze and the strait, and the strange circle that keeps its own counsel.
- **Four new sheets in the same hand.** Zagreus to Echo were painted as cast sheets beside the originals, so the frame, the arch and the name plate still match the first deck card for card.
- **Bind and rewrite spreads wider.** Four new delay cards and two new Thread cards let a reading lean on control instead of damage.

<img src="docs/screens/deck-new-cast.png" alt="The archive at the join between the first cast and the second" width="100%">

The archive at the join between the two casts, all twenty four of the new names in frame. They sit on the same frame, the same arch and the same cartouche as the first twenty five.

## What 2.0 adds

- **A fourth act.** The Labyrinth's Echo takes the run to Knossos, under the bronze maze, where the Minotaur guards what the court buried. Four acts now, each with its own board, enemies and story choice.
- **Ask the Oracle.** A three card reading outside the run. Hold one question, draw the past, the present and the possible, and read the answer across all three.
- **The minor arcana.** Six illustrated signs of the everyday join the archive and the oracle deck.
- **Rare rooms and rare skins.** Some runs open in a room that does not belong to the act, and some characters arrive in a skin from another century.

## How a reading works

<img src="docs/screens/card-draft.png" alt="Card draft" width="100%">

You turn three cards from a six card spread. The first is your **Fate**, it cannot be changed. The other two become your companions on the board. Every card belongs to one mythic character, and that character has one power.

<img src="docs/screens/battle-act1.png" alt="Act I board at the gates of Thebes" width="100%">

Each round gives you two actions. You can play a card, move an ally to an adjacent cell, or both. Every card requires its own named ally to be within range, so the board is as much about positioning as it is about damage.

| Resource | Meaning |
| --- | --- |
| **Will** | The shared life of the whole party. It starts at 14. You do not have per-hero health bars, you protect one number. |
| **Thread** | The expensive currency. Some cards spend it for their strong effect. |
| **Favor** | Earned by reading your enemies well. |
| **Burden** | What the story costs you. Rescues and reckless plays add it. |

<img src="docs/screens/battle-targeting.png" alt="Selecting a foe and playing a card" width="100%">

The foe draws one **Oracle card** for the entire act. Its portrait and power stay pinned above the board, so wrath, aegis, healing or foresight is visible from the first round. Foes mark one ally and advance toward that ally. When a foe is adjacent, it strikes and drains Will by the number printed beside its portrait. Move the marked ally away and the foe has to spend its turn walking.

<img src="docs/screens/battle-midfight.png" alt="Mid fight, Will running low" width="100%">

When Will reaches zero, Thread saves you first, then Favor. Every rescue adds Burden, so survival is never free.

The pause menu keeps the run between turns, and the full rules sit one key away from the board.

| Pause | Rules |
| --- | --- |
| <img src="docs/screens/pause.png" alt="Pause menu" width="100%"> | <img src="docs/screens/rules.png" alt="Rules modal" width="100%"> |

## Four acts, four boards

| Act | Place | Question |
| --- | --- | --- |
| I | [Thebes, Eastern Gate](docs/screens/battle-act1.png) | What shall the city remember? |
| II | [Corinth, the Bridal Hall](docs/screens/battle-act2.png) | What will you offer Medea? |
| III | [Knossos, the Bronze Maze](docs/screens/battle-act3.png) | What name will you give the monster? |
| IV | [Delphi, the Inner Sanctuary](docs/screens/battle-act4.png) | How will you answer the Fates? |

<img src="docs/screens/battle-act2.png" alt="Act II, the bridal hall at Corinth" width="100%">

<img src="docs/screens/battle-act3.png" alt="Act III, under the bronze maze at Knossos" width="100%">

<img src="docs/screens/battle-act4.png" alt="Act IV, the inner sanctuary at Delphi" width="100%">

Each act ends with a story choice that changes your standing in the next one, and between acts a new character card surfaces and joins the circle. The choices compound. A first reading and a fourth reading do not end in the same place.

<img src="docs/screens/choice-act3.png" alt="Naming the monster at Knossos" width="100%">

<img src="docs/screens/story-choice.png" alt="Story choice after Act I" width="100%">

<img src="docs/screens/recruit.png" alt="Recruiting a new card between acts" width="100%">

<img src="docs/screens/final-choice.png" alt="Final choice at Delphi" width="100%">

<img src="docs/screens/ending.png" alt="Epilogue screen" width="100%">

The epilogue keeps a ledger of what you rewrote, what you accepted, how much Favor you won and how much Burden you carried out of the sanctuary.

## Ask the Oracle

<img src="docs/screens/oracle-dlc-switch.png" alt="Ask the Oracle with the Ancient Echoes DLC switched on" width="100%">

A reading that never touches your run. Hold one question in mind, draw three cards from the whole deck, major and minor, and get the past, the present and the possible. A card can arrive reversed, and a reversed card answers with its other voice.

The **Ancient Echoes** switch sits under the question. On, the echo deck joins the draw; off, the reading draws from the hundred cards of the main deck alone (forty nine characters, twenty two classic arcana and twenty nine minor arcana). The switch is a preference, so it never touches a run or its save.

<img src="docs/screens/fortune-reading.png" alt="A three card reading with an Ancient Echo answering" width="100%">

A reading with one echo in it: two character cards and Cancer, an echo of the signs.

## The deck

One hundred and twenty four cards in the archive: forty nine character cards drawn from epic and tragedy rather than from a generic fantasy cast, twenty two classic arcana from the old tarot deck, twenty nine minor arcana signs, and the twenty four Ancient Echoes of the DLC. Gods who govern things, mortals who were governed by them, the old deck that outlived them, the small cards that speak for the everyday, and the echoes that answer from before Olympus.

<img src="docs/screens/deck.png" alt="The archive above the DLC: both casts and the minor arcana" width="100%">

The archive above the DLC, every card in frame: the first cast of twenty five, the second cast of twenty four, and the six minor arcana.

<img src="docs/screens/card-detail.png" alt="Card detail view" width="100%">

Open the archive from the title screen, the pause menu or the epilogue and read every card in the deck.

## Rare runs

<img src="docs/screens/rare-cyber-arcade.png" alt="A rare room, Athens lit by a later century" width="100%">

A run can open in a room that does not belong to its act, and a character can arrive in a skin from another century. Both are rolled once when the reading begins, so a rare run stays rare for all four acts.

## Running it

Requires Node 20 or newer and pnpm.

```bash
pnpm install
pnpm dev            # browser build at http://127.0.0.1:5173
pnpm electron:dev   # same game inside an Electron window
pnpm build          # type check and bundle to dist/
pnpm package:win    # portable Windows build into release/
```

The game keeps its own save in `localStorage`, so a run survives a reload and the title screen offers **Continue the Thread**. A reading at the oracle is not part of a run and never overwrites that save.

## How it is built

- **React 19 + TypeScript**, no game engine and no canvas. The board is CSS grid, the cards are images, the state machine is plain functions in `src/game.ts`.
- **Vite 6** for the dev server and the bundle.
- **Electron 36** with context isolation and sandboxing for the portable desktop build.
- Self hosted fonts through Fontsource, so the app makes no network requests at runtime.

```
src/
  data.ts       49 character cards, 29 minor arcana, 22 classic arcana, 24 Ancient Echoes, four act scripts
  game.ts       the whole rules engine as pure state transitions
  App.tsx       every screen: title, oracle reading, draft, board, archive, epilogue
  styles.css    the manuscript look, all of it
public/
  cards/        the illustrated deck and the card back
  minor/        the twenty nine minor arcana cards
  arcana/       the twenty two classic arcana cards
  echoes/       the twenty four Ancient Echoes, the DLC deck
  skins/        rare character skins
  enemies/      act enemies, including the Knossos set
  backgrounds/  four painted boards, the title poster and the rare rooms
  icons/        Will, Thread, Favor, Burden
electron/       main and preload for the portable build
scripts/        art pipeline that crops generated sheets into single cards
assets/         source sheets, frames, character plates and design studies
docs/screens/   screenshots used in this README
```

## Art pipeline

The illustrations were generated as Mucha style cast sheets, then cut into single cards by `scripts/build_oracle_cards.py`. The script crops the grid, keeps the parchment edge, sets the card size to 512 by 1152 and writes `assets/cards/card-manifest.json`, which the app and the archive both read. `scripts/import_generated_assets.py` does the same work for the newer sets, the minor arcana, the rare skins and the Knossos enemies. The second cast is cut by `scripts/import_expansion_cards.py`, which reads the card list from `assets/cards/expansion-cast.json`, finds the card edges in each new sheet and prints the names in Georgia. Regenerated crops land in `assets/cards/variants/` and are not tracked.

The classic arcana are cut by `scripts/import_classic_arcana.py`, which reads `assets/cards/classic-arcana.json` and the four sheets `assets/cards/sheets/classic-arcana-01.png` to `classic-minor-02.png`. The majors live at `public/arcana/` and the new minors at `public/minor/`; like the echoes, those sheets carry their own lettering, so the script never draws a name plate. A single row of touching cards is divided evenly from its opaque bounding box; a six by two sheet is read from the alpha gutters.

The Ancient Echoes are cut by `scripts/import_ancient_echoes.py`, which reads `assets/cards/ancient-echoes.json` and the two sheets `assets/cards/sheets/ancient-echoes-01.png` and `ancient-echoes-02.png`. Those sheets already carry their own lettering, the numeral or glyph and the name painted into the artwork, so the script finds the gutters between cards, keeps the whole painted border and writes `public/echoes/` without drawing a name plate.

## License

Code is MIT. The card illustrations, background paintings and other artwork are not covered by that license and are not licensed for reuse. See [LICENSE](LICENSE).

## Dreamcatcher · 捕梦网

Open **捕梦网** on the title screen or in the Card Archive. Choose a film, compare both portraits, and equip a look. The full set applies the first look for each character. Your choices persist across runs.

[Download the offline gallery / 下载离线对照画册](https://github.com/NoahIsARider/Oracle/releases/download/v2.4.0/Dreamcatcher.html)

| Character · 角色 | Original · 原皮 | Dreamcatcher · 捕梦网 | Film · 电影与配文 |
|---|:---:|:---:|---|
| 阿喀琉斯<br>Achilles | <img src="public/cards/achilles.png" height="290" alt="Achilles"> | <img src="public/skins/dream/1.png" height="290" alt="宾虚"> | **01 · 宾虚**<br>战车掠过最后一个弯道，风只追得上我的红缨。 |
| 埃阿斯<br>Ajax | <img src="public/cards/ajax.png" height="290" alt="Ajax"> | <img src="public/skins/dream/2.png" height="290" alt="光荣之路"> | **02 · 光荣之路**<br>他们在地图上画了一寸，我的弟兄走了一生。 |
| 阿佛洛狄忒<br>Aphrodite | <img src="public/cards/aphrodite.png" height="290" alt="Aphrodite"> | <img src="public/skins/dream/3.png" height="290" alt="罗密欧与朱丽叶"> | **03 · 罗密欧与朱丽叶**<br>玫瑰可以随你姓什么，只要今夜你还肯翻过那堵墙。 |
| 阿波罗<br>Apollo | <img src="public/cards/apollo.png" height="290" alt="Apollo"> | <img src="public/skins/dream/4.png" height="290" alt="雨中曲"> | **04 · 雨中曲**<br>太阳偶尔也想淋场雨，好听听整条街怎样为它伴奏。 |
| 阿瑞斯<br>Ares | <img src="public/cards/ares.png" height="290" alt="Ares"> | <img src="public/skins/dream/5.png" height="290" alt="万世英雄"> | **05 · 万世英雄**<br>城头还认得这面战旗，哪怕明日披甲上马的只是一具空壳。 |
| 阿里阿德涅<br>Ariadne | <img src="public/cards/ariadne.png" height="290" alt="Ariadne"> | <img src="public/skins/dream/6.png" height="290" alt="迷魂记"> | **06 · 迷魂记**<br>我把红线系在楼梯扶手上。每绕一圈，就离昨天的我更近一点。 |
| 阿尔忒弥斯<br>Artemis | <img src="public/cards/artemis.png" height="290" alt="Artemis"> | <img src="public/skins/dream/7.png" height="290" alt="海蒂"> | **07 · 海蒂**<br>在山上，鹿铃一响，连月亮都知道回家的路。 |
| 阿斯忒里俄斯<br>Asterius | <img src="public/cards/asterius.png" height="290" alt="Asterius"> | <img src="public/skins/dream/8.png" height="290" alt="巴黎圣母院"> | **08 · 巴黎圣母院**<br>全巴黎都听得见我的钟声，只有你听得懂。 |
| 雅典娜<br>Athena | <img src="public/cards/athena.png" height="290" alt="Athena"> | <img src="public/skins/dream/9.png" height="290" alt="花木兰"> | **09 · 花木兰**<br>万里赴戎机，关山度若飞。 |
| 卡珊德拉<br>Cassandra | <img src="public/cards/cassandra.png" height="290" alt="Cassandra"> | <img src="public/skins/dream/10.png" height="290" alt="煤气灯下"> | **10 · 煤气灯下**<br>灯又暗了一寸。这一次，我把它写在了预言的背面。 |
| 刻耳柏洛斯<br>Cerberus | <img src="public/cards/cerberus.png" height="290" alt="Cerberus"> | <img src="public/skins/dream/11.png" height="290" alt="阴间大法师"> | **11 · 阴间大法师**<br>三张嘴各喊一遍你的名字，阴间的值夜班就该交给你了。 |
| 卡俄斯<br>Chaos | <img src="public/cards/chaos.png" height="290" alt="Chaos"> | <img src="public/skins/dream/12.png" height="290" alt="隐形人"> | **12 · 隐形人**<br>绷带一圈圈落下，镜子里露出了宇宙最初的模样。 |
| 卡戎<br>Charon | <img src="public/cards/charon.png" height="290" alt="Charon"> | <img src="public/skins/dream/13.png" height="290" alt="第三人"> | **13 · 第三人**<br>渡钱只收一个人的。可隧道那头，怎么多了一串脚步声？ |
| 喀耳刻<br>Circe | <img src="public/cards/circe.png" height="290" alt="Circe"> | <img src="public/skins/dream/14.png" height="290" alt="莎乐美"> | **14 · 莎乐美**<br>第七重纱落地时，银盘里映出了许愿人的脸。 |
| 得墨忒耳<br>Demeter | <img src="public/cards/demeter.png" height="290" alt="Demeter"> | <img src="public/skins/dream/15.png" height="290" alt="乱世佳人"> | **15 · 乱世佳人**<br>庄园烧尽了。我攥紧裙袋里最后一把麦种。 |
| 狄俄尼索斯<br>Dionysus | <img src="public/cards/dionysus.png" height="290" alt="Dionysus"> | <img src="public/skins/dream/16.png" height="290" alt="查理与巧克力工厂"> | **16 · 查理与巧克力工厂**<br>谁说葡萄只能酿酒？尝尝这颗会让舌头跳舞的糖。 |
| 厄科<br>Echo | <img src="public/cards/echo.png" height="290" alt="Echo"> | <img src="public/skins/dream/17.png" height="290" alt="咫尺天涯"> | **17 · 咫尺天涯**<br>做天使时，我听得见整座城的心事。落地后，我只想听你叫我一声。 |
| 厄勒克特拉<br>Electra | <img src="public/cards/electra.png" height="290" alt="Electra"> | <img src="public/skins/dream/18.png" height="290" alt="哈姆雷特"> | **18 · 哈姆雷特**<br>父亲的幽灵来过了。今夜，该由女儿替他把戏演完。 |
| 厄里斯<br>Eris | <img src="public/cards/eris.png" height="290" alt="Eris"> | <img src="public/skins/dream/19.png" height="290" alt="兰闺惊变"> | **19 · 兰闺惊变**<br>掌声停了四十年，她还在等妹妹替她拉开帷幕。 |
| 欧律狄刻<br>Eurydice | <img src="public/cards/eurydice.png" height="290" alt="Eurydice"> | <img src="public/skins/dream/20.png" height="290" alt="红菱艳"> | **20 · 红菱艳**<br>谢幕时我想回到人间，红鞋却替我又跳了一支舞。 |
| 哈迪斯<br>Hades | <img src="public/cards/hades.png" height="290" alt="Hades"> | <img src="public/skins/dream/21.png" height="290" alt="独行杀手"> | **21 · 独行杀手**<br>巴黎的末班车开走了，地狱的看门犬还在站台上等我。 |
| 赫卡忒<br>Hecate | <img src="public/cards/hecate.png" height="290" alt="Hecate"> | <img src="public/skins/dream/22.png" height="290" alt="黑水仙"> | **22 · 黑水仙**<br>我掌管所有岔路的钥匙，却锁不住从山口吹来的花香。 |
| 赫淮斯托斯<br>Hephaestus | <img src="public/cards/hephaestus.png" height="290" alt="Hephaestus"> | <img src="public/skins/dream/23.png" height="290" alt="摩登时代"> | **23 · 摩登时代**<br>下班铃响过了，铁匠的双手还在替星辰拧紧螺丝。 |
| 赫拉<br>Hera | <img src="public/cards/hera.png" height="290" alt="Hera"> | <img src="public/skins/dream/24.png" height="290" alt="埃及艳后"> | **24 · 埃及艳后**<br>尼罗河把两岸献给我，我只取一支孔雀翎，在盟约上签名。 |
| 赫拉克勒斯<br>Heracles | <img src="public/cards/heracles.png" height="290" alt="Heracles"> | <img src="public/skins/dream/25.png" height="290" alt="淘金记"> | **25 · 淘金记**<br>十二桩苦役我都熬过来了。今晚，谁来教我把皮靴煮软？ |
| 赫尔墨斯<br>Hermes | <img src="public/cards/hermes.png" height="290" alt="Hermes"> | <img src="public/skins/dream/26.png" height="290" alt="罗马假日"> | **26 · 罗马假日**<br>今天不替诸神送信。后座留给一个只有一天假期的姑娘。 |
| 赫斯提亚<br>Hestia | <img src="public/cards/hestia.png" height="290" alt="Hestia"> | <img src="public/skins/dream/27.png" height="290" alt="蝴蝶梦"> | **27 · 蝴蝶梦**<br>炉火记得这座宅邸的每一任女主人，连灰烬也唤着她的名字。 |
| 修普诺斯<br>Hypnos | <img src="public/cards/hypnos.png" height="290" alt="Hypnos"> | <img src="public/skins/dream/28.png" height="290" alt="卡里加里博士的小屋"> | **28 · 卡里加里博士的小屋**<br>请把那只柜子关上。梦神也想睡一个没人指使的觉。 |
| 伊卡洛斯<br>Icarus | <img src="public/cards/icarus.png" height="290" alt="Icarus"> | <img src="public/skins/dream/29.png" height="290" alt="达芬奇的一生"> | **29 · 达芬奇的一生**<br>大师在图纸上替我算好了风，却漏算了我对太阳的爱。 |
| 伊菲革涅亚<br>Iphigenia | <img src="public/cards/iphigenia.png" height="290" alt="Iphigenia"> | <img src="public/skins/dream/30.png" height="290" alt="女继承人"> | **30 · 女继承人**<br>他终于回来了。我举着烛台，慢慢走过那扇没有打开的门。 |
| 美狄亚<br>Medea | <img src="public/cards/medea.png" height="290" alt="Medea"> | <img src="public/skins/dream/31.png" height="290" alt="美人计"> | **31 · 美人计**<br>酒窖的钥匙贴着掌心，我得在下一支舞前学会信任你。 |
| 美杜莎<br>Medusa | <img src="public/cards/medusa.png" height="290" alt="Medusa"> | <img src="public/skins/dream/32.png" height="290" alt="蛇蝎美人"> | **32 · 蛇蝎美人**<br>今晚的珠宝都上了保险，唯独别让摄影机拍到我的眼睛。 |
| 墨盖拉<br>Megaera | <img src="public/cards/megaera.png" height="290" alt="Megaera"> | <img src="public/skins/dream/33.png" height="290" alt="红与黑"> | **33 · 红与黑**<br>红制服许我功名，黑长袍许我前程。复仇女神只肯许我一把剑。 |
| 墨利诺厄<br>Melinoë | <img src="public/cards/melinoe.png" height="290" alt="Melinoë"> | <img src="public/skins/dream/34.png" height="290" alt="化身博士"> | **34 · 化身博士**<br>天亮前，镜中的另一个我抢先吹熄了灯。 |
| 涅墨西斯<br>Nemesis | <img src="public/cards/nemesis.png" height="290" alt="Nemesis"> | <img src="public/skins/dream/35.png" height="290" alt="控方证人"> | **35 · 控方证人**<br>请陪审团留神。刚才那句誓言落下时，天平轻了一分。 |
| 倪克斯<br>Nyx | <img src="public/cards/nyx.png" height="290" alt="Nyx"> | <img src="public/skins/dream/36.png" height="290" alt="德古拉"> | **36 · 德古拉**<br>我把夜色借给伯爵，约好第一声鸡鸣时归还。 |
| 奥德修斯<br>Odysseus | <img src="public/cards/odysseus.png" height="290" alt="Odysseus"> | <img src="public/skins/dream/37.png" height="290" alt="漩涡之外"> | **37 · 漩涡之外**<br>我换过名字，换过港口。旧日的潮水照样找到了我。 |
| 俄狄浦斯<br>Oedipus | <img src="public/cards/oedipus.png" height="290" alt="Oedipus"> | <img src="public/skins/dream/38.png" height="290" alt="罗生门"> | **38 · 罗生门**<br>雨停以前，每个人都说自己亲眼见过真相。包括我这个盲人。 |
| 俄耳甫斯<br>Orpheus | <img src="public/cards/orpheus.png" height="290" alt="Orpheus"> | <img src="public/skins/dream/39.png" height="290" alt="汉诺威广场"> | **39 · 汉诺威广场**<br>那夜广场上响起的曲子，有一小节是火焰替我写的。 |
| 帕特洛克洛斯<br>Patroclus | <img src="public/cards/patroclus.png" height="290" alt="Patroclus"> | <img src="public/skins/dream/40.png" height="290" alt="乡村牧师日记"> | **40 · 乡村牧师日记**<br>今天的日记只写了两行。余下的纸，留给一个沉默的祷告。 |
| 佩涅洛佩<br>Penelope | <img src="public/cards/penelope.png" height="290" alt="Penelope"> | <img src="public/skins/dream/41.png" height="290" alt="琼楼遗恨"> | **41 · 琼楼遗恨**<br>白昼织成的家，入夜便从楼梯尽头一针针脱了线。 |
| 珀耳塞福涅<br>Persephone | <img src="public/cards/persephone.png" height="290" alt="Persephone"> | <img src="public/skins/dream/42.png" height="290" alt="绿野仙踪"> | **42 · 绿野仙踪**<br>沿着黄砖路走吧。就算春天迷了路，也有一颗石榴记得家。 |
| 波塞冬<br>Poseidon | <img src="public/cards/poseidon.png" height="290" alt="Poseidon"> | <img src="public/skins/dream/43.png" height="290" alt="海底两万里"> | **43 · 海底两万里**<br>舷窗外的两万里海疆，都是我曾赤足走过的庭院。 |
| 斯库拉<br>Scylla | <img src="public/cards/scylla.png" height="290" alt="Scylla"> | <img src="public/skins/dream/44.png" height="290" alt="百万人鱼"> | **44 · 百万人鱼**<br>指挥一抬手，我的每一条触腕都在水面开出一朵花。 |
| 西西弗斯<br>Sisyphus | <img src="public/cards/sisyphus.png" height="290" alt="Sisyphus"> | <img src="public/skins/dream/45.png" height="290" alt="悲惨世界"> | **45 · 悲惨世界**<br>他们给我一个囚号。山顶的风却还记得我的名字。 |
| 塔纳托斯<br>Thanatos | <img src="public/cards/thanatos.png" height="290" alt="Thanatos"> | <img src="public/skins/dream/46.png" height="290" alt="诺斯费拉图"> | **46 · 诺斯费拉图**<br>钟敲了十二下，瘟疫的船靠了岸。我收起翅膀，免得惊醒孩子。 |
| 忒修斯<br>Theseus | <img src="public/cards/theseus.png" height="290" alt="Theseus"> | <img src="public/skins/dream/47.png" height="290" alt="黑郁金香"> | **47 · 黑郁金香**<br>黑郁金香别在胸前，今夜的迷宫是整座城。 |
| 扎格柔斯<br>Zagreus | <img src="public/cards/zagreus.png" height="290" alt="Zagreus"> | <img src="public/skins/dream/48.png" height="290" alt="乌鸦"> | **48 · 乌鸦**<br>渡过冥河时，一只乌鸦把你的名字衔了回来。 |
| 宙斯<br>Zeus | <img src="public/cards/zeus.png" height="290" alt="Zeus"> | <img src="public/skins/dream/49.png" height="290" alt="浮士德"> | **49 · 浮士德**<br>雷霆可以劈开契约，却劈不开那个甘愿签字的瞬间。 |
| 美狄亚<br>Medea | <img src="public/cards/medea.png" height="290" alt="Medea"> | <img src="public/skins/dream/50.png" height="290" alt="双重赔偿"> | **50 · 双重赔偿**<br>保单上写着双倍赔偿。亲爱的，你猜酒杯里装了几份？ |
| 俄耳甫斯<br>Orpheus | <img src="public/cards/orpheus.png" height="290" alt="Orpheus"> | <img src="public/skins/dream/51.png" height="290" alt="斯文加利"> | **51 · 斯文加利**<br>摆锤来回七次，满座宾客都忘了歌声原本属于谁。 |
| 狄俄尼索斯<br>Dionysus | <img src="public/cards/dionysus.png" height="290" alt="Dionysus"> | <img src="public/skins/dream/52.png" height="290" alt="大肆挥霍"> | **52 · 大肆挥霍**<br>今夜让钞票像葡萄叶一样落下来，明早再问谁来付账。 |
| 厄科<br>Echo | <img src="public/cards/echo.png" height="290" alt="Echo"> | <img src="public/skins/dream/53.png" height="290" alt="残花泪"> | **53 · 残花泪**<br>雾把街灯揉成一朵黄花，我小心地捧着它，没敢哭出声。 |
| 欧律狄刻<br>Eurydice | <img src="public/cards/eurydice.png" height="290" alt="Eurydice"> | <img src="public/skins/dream/54.png" height="290" alt="祖祖"> | **54 · 祖祖**<br>金笼升到穹顶时，我终于看见了最后一排的你。 |
| 赫尔墨斯<br>Hermes | <img src="public/cards/hermes.png" height="290" alt="Hermes"> | <img src="public/skins/dream/55.png" height="290" alt="雾都孤儿"> | **55 · 雾都孤儿**<br>信使的手快得很，今天却只想多拿一勺热粥。 |
| 赫斯提亚<br>Hestia | <img src="public/cards/hestia.png" height="290" alt="Hestia"> | <img src="public/skins/dream/56.png" height="290" alt="逆旅惊魂"> | **56 · 逆旅惊魂**<br>旅店的招牌在雨里忽明忽灭。我提着灯，逐扇数过去，多了一间房。 |
| 忒修斯<br>Theseus | <img src="public/cards/theseus.png" height="290" alt="Theseus"> | <img src="public/skins/dream/57.png" height="290" alt="乞丐王子"> | **57 · 乞丐王子**<br>换过衣裳才知道，王宫的门只认得金线。 |
| 帕特洛克洛斯<br>Patroclus | <img src="public/cards/patroclus.png" height="290" alt="Patroclus"> | <img src="public/skins/dream/58.png" height="290" alt="少年维特的烦恼"> | **58 · 少年维特的烦恼**<br>蓝衣袋里藏着最后一封信，黄背心下藏着不肯安静的心。 |
| 伊菲革涅亚<br>Iphigenia | <img src="public/cards/iphigenia.png" height="290" alt="Iphigenia"> | <img src="public/skins/dream/59.png" height="290" alt="可怜的富家小姑娘"> | **59 · 可怜的富家小姑娘**<br>整座玩具屋里，只有布娃娃肯听我讲完一个故事。 |
| 奥德修斯<br>Odysseus | <img src="public/cards/odysseus.png" height="290" alt="Odysseus"> | <img src="public/skins/dream/60.png" height="290" alt="马耳他之鹰"> | **60 · 马耳他之鹰**<br>我追了半个地中海的黑鸟，竟停在一张旧金山的书桌上。 |
| 赫拉<br>Hera | <img src="public/cards/hera.png" height="290" alt="Hera"> | <img src="public/skins/dream/61.png" height="290" alt="日落大道"> | **61 · 日落大道**<br>把聚光灯再移近些。天后从来不需要向岁月借光。 |
| 埃阿斯<br>Ajax | <img src="public/cards/ajax.png" height="290" alt="Ajax"> | <img src="public/skins/dream/62.png" height="290" alt="火车怪客"> | **62 · 火车怪客**<br>球网两边各站着一个陌生人，交换的秘密早已越过了界。 |
| 阿佛洛狄忒<br>Aphrodite | <img src="public/cards/aphrodite.png" height="290" alt="Aphrodite"> | <img src="public/skins/dream/63.png" height="290" alt="劳拉"> | **63 · 劳拉**<br>画里的我每晚都在看你。今晚，换你回头了。 |
| 阿瑞斯<br>Ares | <img src="public/cards/ares.png" height="290" alt="Ares"> | <img src="public/skins/dream/64.png" height="290" alt="历劫佳人"> | **64 · 历劫佳人**<br>边境只隔着一条街，正义却要绕过整座城。 |
| 塔纳托斯<br>Thanatos | <img src="public/cards/thanatos.png" height="290" alt="Thanatos"> | <img src="public/skins/dream/65.png" height="290" alt="剪刀手爱德华"> | **65 · 剪刀手爱德华**<br>我能剪出你的侧脸，却不知道该怎样轻轻碰一碰它。 |
| 伊卡洛斯<br>Icarus | <img src="public/cards/icarus.png" height="290" alt="Icarus"> | <img src="public/skins/dream/66.png" height="290" alt="断头谷"> | **66 · 断头谷**<br>马蹄声从雾里追来。我把提灯举高，照见一副空荡荡的衣领。 |
| 赫淮斯托斯<br>Hephaestus | <img src="public/cards/hephaestus.png" height="290" alt="Hephaestus"> | <img src="public/skins/dream/67.png" height="290" alt="科学怪人"> | **67 · 科学怪人**<br>当那只手第一次握住我的手，我才明白造物也会害怕孤独。 |
| 哈迪斯<br>Hades | <img src="public/cards/hades.png" height="290" alt="Hades"> | <img src="public/skins/dream/68.png" height="290" alt="百万英镑"> | **68 · 百万英镑**<br>我向裁缝递去一张大钞。他立刻认出我是地下世界的王。 |
| 雅典娜<br>Athena | <img src="public/cards/athena.png" height="290" alt="Athena"> | <img src="public/skins/dream/69.png" height="290" alt="大都会"> | **69 · 大都会**<br>他们把智慧女神铸成了机器，却忘了取走她胸中的心。 |
| 卡戎<br>Charon | <img src="public/cards/charon.png" height="290" alt="Charon"> | <img src="public/skins/dream/70.png" height="290" alt="将军号"> | **70 · 将军号**<br>从前我只管渡河，今天得把整列火车开过一座着火的桥。 |
| 珀耳塞福涅<br>Persephone | <img src="public/cards/persephone.png" height="290" alt="Persephone"> | <img src="public/skins/dream/71.png" height="290" alt="爱丽丝梦游仙境"> | **71 · 爱丽丝梦游仙境**<br>我可不是疯子，我的现实只是和你的不一样罢了。 |
