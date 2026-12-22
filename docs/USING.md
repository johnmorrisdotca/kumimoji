# Using Kumimoji / Kumimoji の使い方

Back to the [README](../README.md).

[README](../README.md) に戻る。

## Recipes / 使い方の例

### The API alone / API だけを使う

```ts
import "@johnmorrisdotca/kumimoji/words";
import { checkKumimoji, decodeGrid, encodeGrid, judgeWithWords, loadTileWords, runsOf } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("english");
const tiles = decodeGrid("cat/2o/2w")!;          // CAT across, and down from its T
runsOf(tiles).map((run) => run.word); // → ["cat", "tow"]
judgeWithWords(tiles, words).sound; // → true

const wrong = decodeGrid("cat/2x")!;
judgeWithWords(wrong, words).notWords; // → ["tx"]

checkKumimoji(3, "nwosy", "snowy", { level: "hard" }); // → { ok: true }
checkKumimoji(3, "nwosy", "snows", { level: "hard" }); // → { ok: false, reason: "the grid does not use exactly the tiles of the bag", code: "grid-not-the-bag" }
encodeGrid(tiles); // → "cat/2o/2w"
```

### The table, in plain HTML / 素の HTML にテーブルを置く

```html
<div id="table"></div>
<p id="left"></p>
<script type="module">
  import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

  mountKumimoji(document.getElementById("table"), {
    language: "english",
    hand: 7,
    onChange: ({ play }) => (document.getElementById("left").textContent = play.hand.length),
  });
</script>
```

Without a bundler, import from the files as they are published:
`./node_modules/@johnmorrisdotca/kumimoji/dist/ui.js`, or a copy of `dist/`.

バンドラーを使わない場合は、公開されているファイル `./node_modules/@johnmorrisdotca/kumimoji/dist/ui.js` か、`dist/` のコピーをインポートします。

### Angular

```ts no-check
import { Component, ElementRef, OnDestroy, afterNextRender, provideZonelessChangeDetection, signal, viewChild } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { mountKumimoji, type KumimojiTableHandle } from "@johnmorrisdotca/kumimoji/ui";

@Component({
  selector: "app-root",
  template: `<div #box></div><p id="left">{{ left() }}</p>`,
})
class App implements OnDestroy {
  private box = viewChild.required<ElementRef<HTMLElement>>("box");
  private table?: KumimojiTableHandle;
  left = signal("");
  constructor() {
    afterNextRender(() => {
      this.table = mountKumimoji(this.box().nativeElement, { language: "english", hand: 7, onChange: ({ play }) => this.left.set(String(play.hand.length)) });
    });
  }
  ngOnDestroy() {
    this.table?.destroy();
  }
}

bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] });
```

Each of the six framework examples, here and in the README, is taken as it is
written, built from the
packed tarball in a project of its own, and played by taps in Chromium and
WebKit, by `scripts/check-frameworks.mjs`, before a release names it. In each
the bundler splits the word lists into files of their own, which the browser
fetches when a game is first dealt.

このページと README にある6つのフレームワークの例は、どれも書かれたとおりに取り出し、配布パッケージを使って別のプロジェクトでビルドして、Chromium と WebKit でタップして確かめます。リリースの前に `scripts/check-frameworks.mjs` で実行します。どれもバンドラーが単語の一覧を別のファイルに分け、ゲームを初めて配るときにブラウザーが読み込みます。

### What a developer gets / 開発者向けの特長

- **Typed results.** TypeScript types for everything, and a doc comment on every export.
  **型付きの結果。** すべてに TypeScript の型があり、どのエクスポートにも説明コメントがあります。
- **A game you can keep.** `kumimojiToJSON` and `kumimojiFromJSON`, and plain
  text; what is read back is dealt again from its seed and checked, never trusted.
  **保存できるゲーム。** `kumimojiToJSON`、`kumimojiFromJSON`、テキストがあります。読み込むときはシードから配り直して確かめ、そのまま信用しません。
- **No dependencies**, ES modules, a `default` export condition so that
  `require()` loads it too (Node 22 and later), and a `sideEffects` list of only
  the files that define the tag and register the word lists.
  **依存関係はありません。** ES モジュールで、`require()` でも読み込めるよう `default` エクスポート条件があり（Node 22 以降）、`sideEffects` に指定しているのは、タグを定義するファイルと単語の一覧を登録するファイルだけです。
- **Sizes.** The rules, the computer player and the table of players are
  about 44 kB minified (16 kB gzipped); the table for a page is 34 kB (13 kB).
  The English list is 606 kB (277 kB gzipped) and the Japanese 715 kB
  (394 kB), each fetched only when a game in that language is first dealt.
  **大きさ。** ルール、コンピューターの相手、複数人のテーブルはミニファイ後で約44 kB（gzip 後16 kB）、ページ向けテーブルは34 kB（13 kB）です。英語の一覧は606 kB（gzip 277 kB）、日本語は715 kB（394 kB）で、その言語のゲームを初めて配るときだけ読み込みます。
- **Where it runs.** Current Chrome, Edge, Firefox and Safari. The rules have
  no DOM and run in Node 22 and later, Deno, Bun and web workers.
  **動作する環境。** 現行の Chrome、Edge、Firefox、Safari で動きます。ルールは DOM を使わず、Node 22 以降、Deno、Bun、Web Worker で動きます。

The cookbook, with the output of each example, is under [Examples](../README.md#examples--使用例).

出力付きの例は[使用例](../README.md#examples--使用例)にあります。

### Embed builder and reflected settings / 埋め込みビルダーと反映される設定

[Build a crossword-table embed](https://johnmorrisdotca.github.io/kumimoji/builder.html), preview English letters or Japanese kana and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. It saves no play automatically. The builder/frame defaults `keep` off; the existing element default remains on for compatibility.

[クロスワードのテーブルの埋め込みを作る](https://johnmorrisdotca.github.io/kumimoji/builder.html)ページでは、英語の文字か日本語のかなをプレビューして、要素、iframe、モジュール、React 19、Vue、Svelte、Angular、HTML、URL の形式でコードをコピーできます。遊んだ内容は自動保存しません。ビルダーと埋め込みフレームの `keep` は初期状態でオフで、これまでの要素の初期値は互換性のためオンのままです。

Every attribute reflects to a property. New `daily` accepts today or an explicit UTC date (the `seed="daily"` alias remains); `controls`, device/light/dark `theme`, `size` (small 320px, medium 480px, large 640px), pixel `width` and spoken `label` are available. `table`, `saved`, `newGame()` and `setGame()` remain. `options` accepts every native table choice, including initial saved state and callbacks. Readiness is available as `table.ready`; `table.set(...)` updates presentation without redealing. Load errors are visible and reported through `onError`/`kumimoji-error`. `defineTable` accepts a custom tag and is server-safe. See [the embed guide](embeds.md).

すべての属性はプロパティに反映されます。新しい `daily` は今日か UTC の日付を指定できます（`seed="daily"` も使えます）。`controls`、端末・ライト・ダークの `theme`、`size`（小320px、中480px、大640px）、ピクセルの `width`、読み上げ用の `label` があります。`table`、`saved`、`newGame()`、`setGame()` はそのままです。`options` には保存した初期状態やコールバックを含むすべての設定を渡せます。準備の完了は `table.ready` で分かり、`table.set(...)` は配り直さずに表示を更新します。読み込みの失敗は画面に表示し、`onError` と `kumimoji-error` で知らせます。`defineTable` は独自のタグ名を受け付け、サーバーでも安全です。[埋め込みガイド](embeds.md)をご覧ください。

## More examples / そのほかの例

### Points for a finished game / 完成したゲームの得点

A finished game scores 10 a tile, and up to as much again for speed (this one is 770 points at a minute and a half, and 500 at fifteen minutes, when no speed bonus is left). A server that has checked a grid can award the same points the table shows:

完成したゲームは1枚10点で、速さの点が最大で同じだけ加わります（この例は1分半で770点、速さの点がなくなる15分では500点です）。盤を確かめたサーバーは、テーブルと同じ点を付けられます。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { generateKumimoji, kumimojiPoints, loadTileWords } from "@johnmorrisdotca/kumimoji";

await loadTileWords("english");
const dealt = generateKumimoji(7, "hard", 2026);
kumimojiPoints(dealt.givens, 90_000); // → 770
kumimojiPoints(dealt.givens, 900_000); // → 500
```

### Mount the table with options / オプションを指定して置く

`mountKumimoji` plays a whole game alone in one element, and hands back the game as plain data after each change:

`mountKumimoji` は1つの要素でゲーム全体を動かし、変化のたびにゲームを素のデータで返します。

```ts no-run
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

const table = mountKumimoji(document.getElementById("table")!, {
  language: "japanese",
  hand: 11,
  level: "easy",                 // the most wild tiles
  gameLength: "medium",          // half the set
  seed: 2026,
  locale: "ja",                  // the table's own words
  onFinish: (result) => console.log("done", result),
});
await table.newGame({ language: "english", hand: 7 });   // another game, on the same table
table.destroy();
```

### A look of your own / 見た目を変える

`<kumimoji-table cloth="blue">`, or `cloth: "blue"` when you mount, lays the table in one of the family's five cloths, `green`, `blue`, `red`, `black` or `wood`, the same set as the boards on itsutsu.com; `set({ cloth })` changes it in place, keeping the game, and `theme` is laid over it. `KUMIMOJI_CLOTHS` and `clothVars` hold the colours.

`<kumimoji-table cloth="blue">`、またはマウント時の `cloth: "blue"` で、テーブルの布を5種類（`green`、`blue`、`red`、`black`、`wood`）から選べます。itsutsu.com の盤と同じ組み合わせです。`set({ cloth })` はゲームを保ったまま変え、`theme` はその上に適用します。色は `KUMIMOJI_CLOTHS` と `clothVars` にあります。

Every colour is a CSS variable on `.km-root`, so a stylesheet or the `theme` option can restyle the table:

色はすべて `.km-root` の CSS 変数なので、スタイルシートか `theme` オプションで変えられます。

```ts no-run
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

mountKumimoji(document.getElementById("table")!, {
  theme: { "--km-felt": "#23405a", "--km-tile": "#fffdf7", "--km-wild": "#d4a017", "--km-square": "40px" },
});
```

## Loading them / 読み込み方

In a browser, `loadTileWords(language)` fetches the list as its own module
the first time it is needed.
On a server, in a test or in a script there is no browser to fetch it, and the
`words` entry reads the lists from this package's files instead. Import it
once, before anything that deals or judges:

ブラウザーでは、`loadTileWords(language)` が初めて必要になったときに一覧を別のモジュールとして読み込みます。サーバー、テスト、スクリプトでは、`words` エントリーがパッケージのファイルから一覧を読みます。配ったり判定したりする前に一度インポートしてください。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { loadTileWords, tileWords, tileWordsReady } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("english");
tileWordsReady("english"); // → true
words.allowed.size; // → 110316
words.allowed.has("crossword"); // → true
words.allowed.has("kumimoji"); // → false
tileWords("english") === words; // → true
```

`tileWords(language)` hands back the list already loaded, and throws where it
has not been. A `TileWords`
has `allowed` (every word), `byLength`, the tile `mix`, and the functions that
turn tiles into words: `glyphOf`, `soundOf`, `wordOf`, `wildFor`, `isWild`,
`wildSound`, `inventoryKey`, `familyKey`, `formsOf`, `wildOptions` and
`codeOf`.

`tileWords(language)` は読み込み済みの一覧を返し、未読み込みならエラーになります。`TileWords` には `allowed`（全単語）、`byLength`、タイルの構成 `mix` と、タイルを単語にする `glyphOf`、`soundOf`、`wordOf`、`wildFor`、`isWild`、`wildSound`、`inventoryKey`、`familyKey`、`formsOf`、`wildOptions`、`codeOf` があります。
