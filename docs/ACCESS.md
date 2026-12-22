# Access and languages / 対応状況

Back to the [README](../README.md).

[README](../README.md) に戻る。

## Accessibility / アクセシビリティ

- **A keyboard plays it.** Every square and every tile in the hand is a button
  with a name. Tab lands on one square and one tile, the arrow keys move
  between squares (Left, Right, Home and End between the hand's tiles), Enter
  or Space picks a tile up and lays it, and Escape lets go. The keyboard stays
  where it was after each move, and the table's description says so.
  **キーボードで遊べます。** すべてのマスと手札のタイルは名前のあるボタンです。Tab キーで止まるのはマス1つと手札のタイル1つです。矢印キーでマスを移動し（手札の中は左右の矢印、Home、End）、Enter かスペースキーでタイルを持ち上げて置き、Escape で離します。操作のあともキーボードの位置は変わらず、テーブルの説明にもそう書いています。
- **What is happening is said.** The line above the table, the line saying which
  runs are not words, and the note after saving or loading are polite live regions.
  **起きていることを伝えます。** テーブルの上の行、単語でない並びを示す行、保存や読み込みのあとの知らせは、割り込まないライブリージョンです。
- **Targets are big enough.** Every button is at least 44 pixels each way, held by a test.
  **タッチする部分は十分な大きさです。** すべてのボタンは縦横44ピクセル以上で、テストで守っています。
- **Not by colour alone.** A run that is not a word is ringed and listed in
  words; a tile apart from the crossword is faded and said so.
  **色だけに頼りません。** 単語でない並びは丸で囲み、言葉でも示します。離れたタイルは薄くし、そのことを伝えます。
- **Motion.** The table has no animation.
  **動き。** テーブルにアニメーションはありません。
- **Not yet.** Letters cannot be typed to lay a tile, and a screen reader hears
  a grid of squares, not the words they make.
  **まだできていないこと。** 文字を入力して並べることはできません。スクリーンリーダーにはマスの並びが読まれ、できた単語は読まれません。

## Browser support / 対応ブラウザー

Any current browser: Chrome, Edge, Firefox and Safari, on a desk or a phone.
It needs ES2020 and dynamic `import()`. The table is tested in Chromium and in
WebKit, Safari's engine, at phone size with touch and on a desktop. The rules
run in Node 22 and later, Deno, Bun and web workers, and load by `import` and
by `require()`.

現行の Chrome、Edge、Firefox、Safari で、パソコンでもスマートフォンでも動きます。ES2020 と動的 `import()` が必要です。テーブルは Chromium と WebKit で、スマートフォンの大きさのタッチ操作とパソコンの画面で確かめています。ルールは Node 22 以降、Deno、Bun、Web Worker で動き、`import` でも `require()` でも読み込めます。

## Languages / 言語

Two things here have a language, and they are chosen apart. **The tiles** are
English letters or Japanese kana: the `language` option. **The table's words**,
its buttons and status lines, are English, Japanese or French: `locale`, or the
page's `lang`, changed at any time with `setLocale`. An English page can play kana.

言語は2つを別々に選びます。**タイル**は英語の文字か日本語のかな（`language` オプション）です。**テーブルの文言**（ボタンと状態の行）は英語、日本語、フランス語で、`locale` かページの `lang` で決まり、`setLocale` でいつでも変えられます。英語のページでかなを遊ぶこともできます。

The demo takes `?lang=ja` or `?lang=en` in the address. **Japanese:
included; not yet reviewed by a native reader. Corrections welcome.** Every
Japanese string is listed beside its English in
[docs/strings-ja.md](strings-ja.md), and there is an
[issue template](https://github.com/johnmorrisdotca/kumimoji/issues/new?template=fix-a-translation.md)
for fixing one. French: [docs/strings-fr.md](strings-fr.md), `lang="fr"`. Any other language is a table of your own passed as `strings`:

デモは、アドレスに `?lang=ja` か `?lang=en` を付けて言語を指定できます。**日本語に対応していますが、母語とする人の確認はまだ受けていません。修正を歓迎します。** すべての日本語は英語と並べて [docs/strings-ja.md](strings-ja.md) にあり、直すための [issue テンプレート](https://github.com/johnmorrisdotca/kumimoji/issues/new?template=fix-a-translation.md)があります。フランス語は [docs/strings-fr.md](strings-fr.md)、`lang="fr"` です。ほかの言語は、自分で用意した表を `strings` に渡して使います。

```ts
import { KUMIMOJI_STRINGS, kumimojiSay, kumimojiStrings } from "@johnmorrisdotca/kumimoji";

kumimojiSay(KUMIMOJI_STRINGS.ja.left, { n: 12, time: "1:05" }); // → "袋の残り12枚 · 1:05"
kumimojiStrings("en", { draw: "Robar" }).draw; // → "Robar"
```

A new language for the tiles needs a real dictionary of that language, whose licence lets its words be shipped.

タイルに新しい言語を足すには、単語を配布できるライセンスの本物の辞書が必要です。

## The command line / コマンドライン

There is none, on purpose. Checking a word or seeing a deal is a few lines of
Node, and a command that did only that would be a dictionary tool, which this
package is not:

意図して用意していません。単語の確認や配られる内容は、Node で数行書けば分かります。それだけのコマンドは辞書ツールになってしまいますが、このパッケージは辞書ツールではありません。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { generateKumimoji, loadTileWords } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("english");
words.allowed.has("snowy"); // → true
[...generateKumimoji(3, "hard", 44).givens].join(" "); // → "n w o s y"
```
