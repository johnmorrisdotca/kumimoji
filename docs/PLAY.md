# Playing Kumimoji / Kumimoji の遊び方

Back to the [README](../README.md).

[README](../README.md) に戻る。

## How to play / 遊び方

1. Everyone starts with a hand of tiles from the bag: 7 or 11.

   全員が袋から取った手札で始めます。手札は7枚か11枚です。

2. Lay your tiles on the table as a crossword of your own. Every run of two or
   more tiles, across and down, must be a word, and every tile must join the
   one crossword. Move or take back tiles as often as you like.

   タイルを自分のクロスワードとしてテーブルに並べます。縦横の2枚以上の並びはすべて単語で、すべてのタイルが1つのクロスワードにつながる必要があります。タイルは何度でも動かしたり戻したりできます。

3. When your hand is empty and the crossword is sound, draw the next tile. At
   a table, everyone draws together.

   手札がなくなり盤が正しければ、次の1枚を引きます。複数人のテーブルでは全員が一緒に引きます。

4. Stuck with a tile? Trade it for three from the bag.

   使えないタイルがあれば、袋の3枚と交換できます。

5. A wild tile is any letter or kana you give it, and reads as that in every
   word it is part of.

   ワイルドは好きな文字やかなにでき、関係するすべての単語でその文字として読みます。

6. Near the end of the bag, a player who lays their last tile in a sound
   crossword goes out. Everyone else has one last turn to do the same, and all
   who go out win. Alone, you use every tile in the bag and race the clock.

   袋の残りが少なくなったら、正しいクロスワードに最後のタイルを置いた人が上がります。ほかの全員にもあと1回ずつ手番があり、その手番で上がった人も含めて、上がった人は全員勝ちです。1人の場合は袋の全タイルを使い、時間に挑みます。

| Rule / ルール | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Tiles in a set<br>1セットのタイル | 144 | `TILE_MIX`, `TILE_MIX_TOTAL`, `JAPANESE_TILE_MIX` |
| Opening hands<br>最初の手札 | 7 or 11 (and 3, for tests and examples)<br>7枚か11枚（テストと例には3枚もあります） | `KUMIMOJI_HANDS` |
| Tiles in a short game, for a hand of 3, 7, 11<br>手札3、7、11の短いゲームの枚数 | 5, 40, 50 | `KUMIMOJI_BAG`, `kumimojiTileCount` |
| Wild tiles in a short game of 40, at easy, medium, hard<br>40枚の短いゲームの、やさしい、ふつう、難しいのワイルド数 | 6, 3, 0 | `KUMIMOJI_WILDS`, `kumimojiWildCount` |
| A draw<br>引く枚数 | 1 tile | `KUMIMOJI_DRAW` |
| A trade<br>交換 | 1 tile back for 3<br>1枚を戻して3枚を取ります | `KUMIMOJI_TRADE` |
| A diagonal run is read from<br>斜めの並びと数える最小の枚数 | 3 tiles | `DIAGONAL_RUN_LEAST` |
| Players at a table<br>テーブルの人数 | 2 to 8 | `KUMIMOJI_PARTY` |
| Points for a finished game<br>完成したゲームの点 | 10 a tile, and up to as much again for speed<br>1枚10点と、最大で同じだけの速さの点 | `KUMIMOJI_SCORE`, `kumimojiPoints` |

### Dealing a game / ゲームを配る

`generateKumimoji(hand, level, seed, options?)` takes a hand of 3, 7 or 11; a
level of `"easy"`, `"medium"` or `"hard"` (the most wild tiles, some, none);
and the options `language` (`"english"` or `"japanese"`), `gameLength`
(`"short"`, `"medium"`, or `"full"`, the whole set), `doubleSet` (two English
sets) and `diagonals`. It returns a `KumimojiDeal`: the bag as `givens`, one
character a tile in the order they come out, and one finished grid as
`solution`, which proves the bag can be finished and is never shown.

`generateKumimoji(hand, level, seed, options?)` は、手札の枚数（3、7、11）、難しさ（`"easy"`、`"medium"`、`"hard"`。ワイルドが最多、少し、なし）と、オプションの `language`（`"english"` か `"japanese"`）、`gameLength`（`"short"`、`"medium"`、セット全部の `"full"`）、`doubleSet`（英語2セット）、`diagonals` を受け取ります。返る `KumimojiDeal` には、出てくる順の1枚1文字の袋 `givens` と、袋を使い切れることを示す完成した盤 `solution` があります。`solution` は表示しません。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { deal, generateKumimoji, loadTileWords, tilesLeft, wordsInHand } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("english");
const dealt = generateKumimoji(7, "medium", 2026);
dealt.givens.length; // → 40
dealt.givens.slice(0, 7); // → "xbsnnny"
[...dealt.givens].filter((tile) => tile === "*").length; // → 3

const play = deal(dealt.givens, 7);
tilesLeft(play); // → 33
wordsInHand(play.hand, words); // → ["by"]
```

### Tiles, squares and grids / タイル、マス、盤

- **A square** is a string key, `squareAt(row, col)`, and `placeOf(square)`
  reads it back. Rows and columns are any whole numbers: the table has no
  edges.
  **マス**は `squareAt(row, col)` の文字列キーで、`placeOf(square)` で読み戻します。行と列はどんな整数でもよく、テーブルに端はありません。
- **A tile** is one character. An English letter is itself; `*` is a wild with
  no letter; a capital is a wild given that letter (`assignHandTile`). A kana
  is a private-use character, its place in `BASE_KANA` above
  `KANA_TILE_START`, or above `KANA_WILD_START` for a wild given that kana.
  `tileFace(tile)` says what is printed on any of them, and
  the loaded list's `glyphOf`, `wordOf` and `wildFor` turn tiles into words
  and back.
  **タイル**は1文字です。英字はそのまま、`*` は文字のないワイルド、大文字はその文字にしたワイルドです（`assignHandTile`）。かなは私用領域の文字で、`BASE_KANA` 内の位置を `KANA_TILE_START`（そのかなにしたワイルドは `KANA_WILD_START`）に足したものです。`tileFace(tile)` はタイルに印刷される内容を返し、読み込んだ一覧の `glyphOf`、`wordOf`、`wildFor` はタイルと単語を変換します。
- **A grid** is a `Map` from square to tile. `encodeGrid` writes it as a
  string drawn from its own top-left tile, `cat/2o/2w`, and `decodeGrid` reads
  that back.
  **盤**はマスからタイルへの `Map` です。`encodeGrid` は左上のタイルを基準に `cat/2o/2w` のような文字列にし、`decodeGrid` で読み戻します。

### Playing / 手

| Move / 手 | What it does / できること |
| --- | --- |
| `deal(bag, handSize)` | The opening hand, and an empty table<br>最初の手札と空のテーブル |
| `placeFromHand(play, handAt, square)` | A tile from the hand onto an empty square<br>手札のタイルを空きマスに置きます |
| `swapWithHand(play, handAt, square)` | A tile from the hand onto a square that holds one: they change places<br>手札のタイルと盤のタイルを入れ替えます |
| `moveOnTable(play, from, to)` | A tile on the table to another square<br>盤のタイルを別のマスへ動かします |
| `liftToHand(play, square)`, `liftAll(play)` | A tile, or every tile, back to the hand<br>1枚または全部を手札に戻します |
| `assignHandTile(play, handAt, face)`, `assignTableTile(play, square, face)` | Give a wild its letter or kana<br>ワイルドの文字を決めます |
| `sortHand(play)` | The hand in order, wilds last<br>手札を並べ替えます。ワイルドは最後です |
| `draw(play)` | The next tile out of the bag; `mayDraw(play, verdict)` says whether it may be pressed<br>袋の次の1枚を引きます。押せるかは `mayDraw` で分かります |
| `trade(play, handAt)` | One tile back for three; `mayTrade(play)` says whether the bag has them<br>1枚を3枚と交換します。3枚が袋にあるかは `mayTrade` で分かります |
| `isFinished(play, verdict)` | The bag empty, the hand used, every run a word in one piece<br>袋も手札も空で、どの並びも単語になり、全体が1つにつながっているかを返します |

Each returns a new `TilePlay` and leaves the one it was given alone.

どれも新しい `TilePlay` を返し、渡したものは変えません。

### Japanese / 日本語

```ts
import "@johnmorrisdotca/kumimoji/words";
import { BASE_KANA, deal, generateKumimoji, loadTileWords, tileKana } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("japanese");
[...BASE_KANA].length; // → 45
[tileKana("が"), tileKana("ゃ"), tileKana("を"), tileKana("っ")]; // → ["か", "や", "お", "つ"]
words.allowed.size; // → 162324
words.allowed.has("ことは"); // → true

const dealt = generateKumimoji(7, "medium", 2026, { language: "japanese" });
deal(dealt.givens, 7).hand.map(words.glyphOf).join(""); // → "はしんゆほしも"
```

The tiles are the 45 base hiragana. A word is spelt with the base of each of
its kana, so ことば is played, and listed, as ことは: a tile shows the other
forms it plays as in its corner (`CORNER_FORMS`, `formsOfTile`).

タイルは基本のひらがな45種類です。単語は各かなの基本形で綴るので、ことば は ことは として遊び、一覧にも載っています。タイルの角には、ほかにどの形で使えるかを表示します（`CORNER_FORMS`、`formsOfTile`）。

### The day's seed / その日のシード

| Export / エクスポート | What it does / できること |
| --- | --- |
| `kumimojiDay(date)` | The day a moment falls on, in UTC, written `YYYY-MM-DD`<br>ある時刻の UTC の日付を `YYYY-MM-DD` で返します |
| `kumimojiDailySeed(date)` | That day's seed: the date as a number, so 2026-10-01 is `20261001`<br>その日のシードで、日付を数にしたものです |

```ts
import { kumimojiDailySeed } from "@johnmorrisdotca/kumimoji";

kumimojiDailySeed(new Date("2026-10-01T12:00:00Z")); // → 20261001
kumimojiDailySeed(new Date("2026-10-01T23:59:59Z")); // → 20261001
```

The day is the UTC date, so it changes at one moment for the whole world, and
everybody who deals from it with the same settings (language, hand, level and
length) gets the same bag in the same order. It is the same number as Tane's
`dailySeed`, so a page that uses both agrees; Kumimoji does not need Tane. The
race against the clock is each player's own.

日付は UTC なので、世界中で同じ瞬間に変わります。同じ設定（言語、手札、難しさ、長さ）で配れば、全員に同じ順番の同じ袋が配られます。Tane の `dailySeed` と同じ値なので、両方を使うページでも一致します。Kumimoji を使うのに Tane は必要ありません。時間との勝負はプレイヤーごとです。

### A table of players / 複数人のテーブル

```ts
import "@johnmorrisdotca/kumimoji/words";
import { decodeParty, encodeParty, endTurn, generateKumimoji, handCanSpell, judgeWithWords, loadTileWords, nameOf, placeFromHand, seatPlay, squareAt, startParty, withSeatPlay } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("english");
const settings = { size: 7, level: "medium", seed: 2026, gameLength: "short", language: "english", doubleSet: false, diagonals: false, hints: false } as const;
const dealt = generateKumimoji(settings.size, settings.level, settings.seed);

let game = startParty(settings, dealt.givens, ["Ann", { name: "Computer 1", computer: true }]);
game.players.map((player) => player.hand.length); // → [7, 7]
nameOf(game, game.turn); // → "Ann"

// The player to move plays their own hand and table as a TilePlay:
game = withSeatPlay(game, placeFromHand(seatPlay(game), 1, squareAt(0, 0)));
game = withSeatPlay(game, placeFromHand(seatPlay(game), 5, squareAt(0, 1)));
const verdict = judgeWithWords(seatPlay(game).tiles, words);
verdict.sound; // → true
game = endTurn(game, verdict, (hand) => handCanSpell(hand, words));
nameOf(game, game.turn); // → "Computer 1"

decodeParty(encodeParty(game), words.familyKey)!.turn; // → 1
```

Ann lays BY and ends her turn. `afterComputerTurn(game, words)` plays a
computer seat's whole turn, and `planComputerTurn` lists its steps, for a page
to show them one at a time. `encodeParty` keeps a table as text, and
`decodeParty` reads it back, checking every tile held against the bag.

Ann は BY を置いて手番を終えます。`afterComputerTurn(game, words)` はコンピューターの席の手番をまとめて実行し、`planComputerTurn` は手順を返すので、ページで1つずつ表示できます。`encodeParty` はテーブルをテキストにし、`decodeParty` は持っているすべてのタイルを袋と照らして読み戻します。

## Keeping a game, export and import / ゲームの保存、書き出し、読み込み

A game alone is kept as how it was set up, its seed, and where the player has
got to; never the bag, which the seed deals again.

1人のゲームは、設定、シード、進み具合で保存します。袋はシードから配り直せるので保存しません。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { KUMIMOJI_STRINGS, deal, draw, encodeGrid, generateKumimoji, kumimojiFromJSON, kumimojiToJSON, kumimojiToText, loadTileWords, placeFromHand, squareAt } from "@johnmorrisdotca/kumimoji";

await loadTileWords("english");
const dealt = generateKumimoji(3, "hard", 44);
let play = deal(dealt.givens, 3);
play = placeFromHand(play, 0, squareAt(0, 0));
play = placeFromHand(play, 1, squareAt(0, 1));
play = placeFromHand(play, 0, squareAt(0, 2));
play = placeFromHand(draw(play), 0, squareAt(0, -1));
const saved = { deal: dealt, play, elapsedMs: 65_000 };

const text = kumimojiToJSON(saved);
JSON.parse(text).progress; // → "4:::snow"
const back = await kumimojiFromJSON(text);
encodeGrid(back!.play.tiles); // → "snow"
back!.play.bag; // → "nwosy"

await kumimojiFromJSON(text.replace("4:::snow", "4:::snob")); // → null
await kumimojiFromJSON("not a game"); // → null

kumimojiToText(saved); // → "Kumimoji: English, a hand of 3, seed 44\nS N O W\nHand: empty\nIn the bag: 1\nTime: 1:05\n"
kumimojiToText(saved, KUMIMOJI_STRINGS.ja).split("\n")[0]; // → "組み文字: 英語、手札3枚、シード 44"
```

The JSON, as `kumimojiToJSON` writes it:

`kumimojiToJSON` が書き出す JSON は次のとおりです。

```json
{
  "format": 1,
  "game": "kumimoji",
  "generator": "kumimoji 1.7.2",
  "size": 3,
  "level": "hard",
  "seed": 44,
  "language": "english",
  "gameLength": "short",
  "doubleSet": false,
  "diagonals": false,
  "progress": "4:::snow",
  "elapsedMs": 65000
}
```

- **The JSON reads back in, and nothing in it is trusted.** `kumimojiFromJSON`
  deals the bag again from the seed, and opens the game only if every tile in
  the hand and on the table is one that came out of that bag and was not
  given back. A B nobody drew, a later `format`, another game's file or
  anything that is not JSON resolves to `null`. It is a promise because it
  loads the word list of the game's language first.
  **JSON は読み戻せて、中身はそのまま信用しません。** `kumimojiFromJSON` はシードから袋を配り直し、手札と盤のタイルがその袋から出て戻していないものだけの場合に開きます。引いていない B、新しい `format`、別のゲームのファイル、JSON でないものは `null` になります。言語の単語一覧を先に読み込むため、Promise を返します。
- **`format`** is `KUMIMOJI_EXPORT_FORMAT`, raised only when an old reader would misread the new shape.
  **`format`** は `KUMIMOJI_EXPORT_FORMAT` で、古い読み込み側が誤読する形に変えるときだけ上げます。
- **`progress`** is what `encodeTileProgress` writes: how many tiles have been
  taken, the tiles traded back, the hand in its order, and the grid
  (`encodeGrid`), with colons between. `decodeTileProgress(progress, bag,
  language)` reads it against a bag.
  **`progress`** は `encodeTileProgress` が書く、引いた枚数、戻したタイル、手札の順、盤（`encodeGrid`）をコロンで区切ったものです。`decodeTileProgress(progress, bag, language)` で袋と照らして読みます。
- **The text** is the crossword as it lies, for a chat or a note:
  `gridToText(tiles, language)` alone is the grid, English letters spaced with
  a dot for an empty square, kana side by side with a full-width dot.
  **テキスト**はチャットやメモ向けの、並んだままのクロスワードです。`gridToText(tiles, language)` は盤だけを返し、英字は空白を入れて空きマスを点で、かなは詰めて全角の点で表します。
- **In the table** it is *Save and load*, under the buttons, and the clock goes on from where it was.
  **テーブルでは**ボタンの下の「保存と読み込み」にあり、時計は続きから進みます。
