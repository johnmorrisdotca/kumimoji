# Kumimoji reference / Kumimoji リファレンス

Back to the [README](../README.md).

[README](../README.md) に戻る。

## API

The [documentation](https://johnmorrisdotca.github.io/kumimoji/docs/) includes bilingual guides, local search, signatures, parameters, return values and checked examples, built from source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/kumimoji/api.html) preserves export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/kumimoji/docs/)には、英語と日本語のガイド、サイト内検索、型、引数、戻り値、確認済みの例があり、`pnpm docs:site` がソースから作ります。[API 一覧](https://johnmorrisdotca.github.io/kumimoji/api.html)は各エクスポートのアンカーを保ちます。

Every function, type and constant has a doc comment, so an editor shows this
as you type. The entries:

すべての関数、型、定数に説明コメントがあるので、エディターで入力中に表示されます。エントリーは次のとおりです。

| Entry / エントリー | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/kumimoji` | Dealing, playing, judging, the table of players, the computer player, keeping and export, and the table's words<br>配る、遊ぶ、判定、複数人のテーブル、コンピューターの相手、保存と書き出し、テーブルの文言 |
| `@johnmorrisdotca/kumimoji/words` | Reads both word lists from this package's files, for a server, a test or a script: `loadTileWordsFromModule`<br>サーバー、テスト、スクリプト向けに、2つの単語一覧をパッケージのファイルから読みます（`loadTileWordsFromModule`） |
| `@johnmorrisdotca/kumimoji/ui` | `mountKumimoji`, a whole game alone in plain DOM, and `boardModel`<br>素の DOM で1人のゲーム全体を動かす `mountKumimoji` と `boardModel` |
| `@johnmorrisdotca/kumimoji/element` | `KumimojiTable`, the `<kumimoji-table>` element's class, to extend or to define under another name<br>`<kumimoji-table>` のクラス。継承したり別の名前で定義したりできます |
| `@johnmorrisdotca/kumimoji/element/define` | Defines `<kumimoji-table>` on the page by being imported; exports nothing<br>インポートするとページに `<kumimoji-table>` を定義します。何もエクスポートしません |
| `@johnmorrisdotca/kumimoji/react` | `KumimojiBoard` and `KumimojiTable`<br>`KumimojiBoard` と `KumimojiTable` |

### The calls to learn first / 最初に覚える関数

| Call / 呼び出し | What it does / できること |
| --- | --- |
| `generateKumimoji(hand, level, seed, options?)` | A game dealt from a seed: the bag, and one grid that finishes it<br>シードから配るゲーム。袋と、それを使い切る盤の1例です |
| `deal(bag, handSize)` and `placeFromHand`, `moveOnTable`, `liftToHand`, `draw`, `trade` | The opening hand, and each move, every one returning a new game<br>最初の手札と各手。どれも新しいゲームを返します |
| `judgeWithWords(tiles, words)` | What is wrong with a grid, or that it is sound<br>盤の問題点、または正しいことを返します |
| `isFinished(play, verdict)` | Whether the bag is empty, the hand used and every run a word in one piece<br>袋も手札も空で、どの並びも単語になり、全体が1つにつながっているかを返します |
| `checkKumimoji(size, givens, answer, options?)` | The one check a server runs on a finished grid; a refusal has `reason`, `code`, `values` (`KUMIMOJI_CHECK_REASONS`, `kumimojiRefusal`)<br>サーバーが完成した盤を確かめる関数。拒否の結果には `reason`、`code`、`values` があります（`KUMIMOJI_CHECK_REASONS`、`kumimojiRefusal`） |
| `loadTileWords(language)` | A word list, fetched when first needed<br>単語の一覧を、初めて必要になったときに読み込みます |
| `mountKumimoji(element, options?)` and `<kumimoji-table>` | The table, in one call or one tag<br>テーブルを関数1回かタグ1つで置きます |
| `kumimojiToJSON`, `kumimojiFromJSON` | A game kept, and read back without trusting it<br>ゲームを保存し、信用せずに読み戻します |

### The long tables / 長い表

The types, and the tables of every export for dealing and judging, tiles and grids, playing and keeping a game, a table of players and looking at the table are in [docs/API.md](API.md), and every export of every entry point, with its signature and doc comment, is in the [API reference](https://johnmorrisdotca.github.io/kumimoji/api.html). The types the package exports are listed there too.

型と、配る・判定、タイルと盤、遊ぶ・保存、複数人のテーブル、テーブルを見るためのすべてのエクスポートの表は [docs/API.md](API.md) にあります。すべてのエントリーポイントのエクスポートは、型の定義と説明コメント付きで [API リファレンス](https://johnmorrisdotca.github.io/kumimoji/api.html)にあります。パッケージがエクスポートする型も載っています。

### The table / テーブル

`mountKumimoji(element, options?)` from `@johnmorrisdotca/kumimoji/ui` deals and plays a whole game alone in the element and returns a handle (`play()`, `saved()`, `newGame(options?)`, `setGame(saved)`, `setLocale(locale, strings?)`, `ready`, `set(options)`, `destroy()`). Its options are `language`, `hand`, `level`, `gameLength`, `diagonals`, `seed`, `onFinish`, `onChange`, `locale`, `strings`, `theme`, `keep`, `controls`, `saved` and `onError`; each, with its default, is in [docs/API.md](API.md#the-table).

`@johnmorrisdotca/kumimoji/ui` の `mountKumimoji(element, options?)` は、要素の中で1人のゲームを配って動かし、ハンドル（`play()`、`saved()`、`newGame(options?)`、`setGame(saved)`、`setLocale(locale, strings?)`、`ready`、`set(options)`、`destroy()`）を返します。オプションは `language`、`hand`、`level`、`gameLength`、`diagonals`、`seed`、`onFinish`、`onChange`、`locale`、`strings`、`theme`、`keep`、`controls`、`saved`、`onError` です。各オプションと初期値は [docs/API.md](API.md#the-table) にあります。

### The element / 要素

`<kumimoji-table>` is `mountKumimoji` as a tag: `@johnmorrisdotca/kumimoji/element/define` defines it. Its attributes are `language`, `hand`, `level`, `length`, `diagonals`, `seed` (a number, or `daily`), `lang` and `keep`; it fires `kumimoji-change` and `kumimoji-finish`, which bubble. Every attribute, event and property is in [docs/API.md](API.md#the-element).

`<kumimoji-table>` は `mountKumimoji` をタグにしたもので、`@johnmorrisdotca/kumimoji/element/define` が定義します。属性は `language`、`hand`、`level`、`length`、`diagonals`、`seed`（数か `daily`）、`lang`、`keep` です。`kumimoji-change` と `kumimoji-finish` を発火し、どちらも親へ伝わります。すべての属性、イベント、プロパティは [docs/API.md](API.md#the-element) にあります。

### The React components / React コンポーネント

```jsx
import { useEffect, useState } from "react";
import { deal, generateKumimoji, judgeWithWords, liftToHand, loadTileWords, placeFromHand } from "@johnmorrisdotca/kumimoji";
import { KumimojiBoard } from "@johnmorrisdotca/kumimoji/react";

export function Board() {
  const [words, setWords] = useState(null);
  const [play, setPlay] = useState(null);
  useEffect(() => {
    void loadTileWords("english").then((loaded) => {
      setWords(loaded);
      setPlay(deal(generateKumimoji(7, "hard", 2026).givens, 7));
    });
  }, []);
  if (words === null || play === null) return <p>Dealing…</p>;
  // A press on an empty square lays the first tile of the hand there; a press on a tile takes it back.
  const press = (square) => setPlay(play.tiles.has(square) ? liftToHand(play, square) : play.hand.length > 0 ? placeFromHand(play, 0, square) : play);
  return <KumimojiBoard tiles={play.tiles} verdict={judgeWithWords(play.tiles, words)} glyphOf={words.glyphOf} onSquare={press} square={44} />;
}
```

The props of `KumimojiBoard` (`tiles`, `verdict`, `glyphOf`, `onSquare`, `held`, `square`, and anything else for its `<div>`) and of `KumimojiTable` are in [docs/react.md](react.md).

`KumimojiBoard`（`tiles`、`verdict`、`glyphOf`、`onSquare`、`held`、`square`、`<div>` の属性）と `KumimojiTable` の props は [docs/react.md](react.md) にあります。

## Theming / テーマ

Every colour is a CSS variable on `.km-root`. Set them in your stylesheet with a selector more specific than the table's own, such as
`#table .km-root`, or pass them as `theme`, which wins in light and dark alike.

色はすべて `.km-root` の CSS 変数です。テーブル自身より詳細度の高いセレクター（`#table .km-root` など）でスタイルシートに指定するか、`theme` として渡します。`theme` はライトとダークの両方で優先されます。

| Variable / 変数 | What it sets / 対象 | Light / ライト | Dark / ダーク |
| --- | --- | --- | --- |
| `--km-square` | The side of a square and of a tile<br>マスとタイルの1辺 | `44px` | the same<br>同じ |
| `--km-felt` | The table<br>テーブル | `#2f5d4a` | `#1e3a2f` |
| `--km-grid-line` | An empty square<br>空きマス | `rgba(255,255,255,.12)` | the same<br>同じ |
| `--km-tile`, `--km-tile-ink` | A tile and its letter<br>タイルと文字 | `#f3e6c8`, `#2a2118` | the same<br>同じ |
| `--km-wild` | A wild tile<br>ワイルドタイル | `#f6d27a` | the same<br>同じ |
| `--km-wrong` | The ring round a run that is not a word<br>単語でない並びの丸 | `#d9534f` | the same<br>同じ |
| `--km-held` | The ring round the tile picked up<br>持ち上げたタイルを囲む線 | `#ffcf3f` | the same<br>同じ |
| `--km-ink` | Text<br>文字 | `#1f2320` | `#ece8dc` |
| `--km-panel` | The hand, the buttons, and saving and loading<br>手札、ボタン、保存と読み込み | `#f7f3ea` | `#1d201e` |
| `--km-line` | Button edges<br>ボタンの枠 | `rgba(20,20,20,.35)` | `rgba(255,255,255,.25)` |
| `--km-accent`, `--km-accent-ink` | The main button<br>主なボタン | `#2f5d4a`, `#fff` | `#6fb08f`, `#10150f` |
| `--km-radius` | The table's corners<br>テーブルの角 | `12px` | the same<br>同じ |
| `--km-font` | The typeface<br>書体 | `system-ui, …` | the same<br>同じ |

A slate table with ivory tiles:

灰青色のテーブルと象牙色のタイルの例です。

```js no-run
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

mountKumimoji(document.getElementById("table"), {
  theme: { "--km-felt": "#23405a", "--km-tile": "#fffdf7", "--km-wild": "#d4a017", "--km-accent": "#b5452c", "--km-square": "40px" },
});
```

`KumimojiBoard` has colours of its own; style it through `style` and `className`.

`KumimojiBoard` には独自の色があります。`style` と `className` で変えてください。

## Limits / 上限

| Limit / 項目 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Opening hand<br>最初の手札 | 3, 7 or 11<br>3、7、11枚 | `KUMIMOJI_HANDS` |
| A word<br>単語の長さ | 2 to 15 tiles<br>2〜15枚 |  |
| A finished grid, either way<br>完成した盤の縦横 | 60 squares<br>60マス | `KUMIMOJI_GRID_MOST` |
| Players at a table<br>テーブルの人数 | 2 to 8<br>2〜8人 | `KUMIMOJI_PARTY` |
| A player's name<br>名前の長さ | 20 characters<br>20文字 | `KUMIMOJI_PARTY` |
| Words one hand is offered as help<br>手札1つのヒントの単語数 | 40<br>40語 | `HELP_WORDS_MOST` |
| A seed<br>シード | a whole number from 0 to 4,294,967,295<br>0から4,294,967,295の整数 |  |
| Two sets at once<br>2セット | English only<br>英語だけ |  |
