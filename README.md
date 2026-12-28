<p align="center"><a href="https://johnmorrisdotca.github.io/kumimoji/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/thumbnail.png" alt="Kumimoji: letter tiles laid in a crossword by the package's own computer player." width="1200"></picture></a></p>

<h1 align="center">Kumimoji <sub>組み文字</sub> — Crossword tile game in English and Japanese</h1>

<p align="center"><strong>The crossword tile race: a word game where you build one crossword from a bag of letter tiles.</strong><br>
In English and in Japanese kana. The rules as pure, seeded TypeScript, two word lists, a computer player, and a table to play on in React, Vue, Svelte, Angular or plain HTML.</p>

<p align="center"><strong>袋に入った文字タイルで、自分のクロスワードを組み立てる速さを競う単語ゲームです。</strong><br>
英語と日本語のかなで遊べます。シードで決まる純粋な TypeScript のルール、2つの単語の一覧、コンピューターの対戦相手、React、Vue、Svelte、Angular、素の HTML で使えるテーブルがあります。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/kumimoji/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/kumimoji/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kumimoji"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/kumimoji?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="Code: MIT licence" src="https://img.shields.io/badge/code-MIT-2f5d4a"></a>
  <a href="./NOTICE.md"><img alt="Japanese word list: CC BY-SA 4.0" src="https://img.shields.io/badge/Japanese%20words-CC%20BY--SA%204.0-b5452c"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/kumimoji/docs/api/main/index.html"><img alt="17.9 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-17.9%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kumimoji#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/kumimoji/"><strong>Play a game →</strong></a> · <a href="https://johnmorrisdotca.github.io/kumimoji/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/kumimoji/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/kumimoji/api.html">API reference</a> · <a href="docs/API.md">The API in full</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page's header, the choices for tiles, hand and wild tiles, and a green table with a crossword half built from SYNDIC, MAUP and PA crossing, one tile left in the hand and the buttons under it." width="720">
</picture>
<br><em>An English game half way, on a desk: a crossword of SYNDIC and the words that cross it.</em>
<br><em>パソコンで遊んでいる英語のゲームの途中です。SYNDIC と、それに交差する単語のクロスワードです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese kana: a green table with a crossword built from kana tiles, and a hand and buttons under it." width="220">
</picture>
<br><em>A game in kana on a phone, in the device's light or dark.</em>
<br><em>スマートフォンで遊ぶかなのゲームです。端末のライトまたはダーク設定に合わせて表示されます。</em>
</td>
</tr>
</table>

A word game engine for the race to build a crossword. Every player lays their
own tiles as words that cross, draws another when the hand is used and every
run is a word, and the first to use the last tile wins. Play alone against
the clock, or at a table of two to eight sharing one bag.

単語を組んでクロスワードを作る速さを競うゲームのエンジンです。プレイヤーはそれぞれ自分のタイルを交差する単語として並べ、手札がなくなり、どの並びも単語になったら次の1枚を引きます。最後のタイルを最初に使った人の勝ちです。1人で時間に挑むことも、2人から8人で1つの袋を使って遊ぶこともできます。

- **What is different.** A game is dealt from a seed by laying a crossword
  first, so every bag can be finished and two players racing a seed get the
  same tiles. It plays in Japanese as well as English, on 45 kana tiles. A
  finished grid is checked in time proportional to its size.
- **What it costs a project.** No dependencies. The word lists are large, and
  are fetched only when a game first needs them.

- **ほかと違うところ。** シードをもとに、先にクロスワードを組んでから配るので、どの袋も必ず使い切れます。同じシードで競う2人には同じタイルが配られます。英語だけでなく、45種類のかなタイルを使う日本語でも遊べます。完成した盤は、大きさに比例する時間で確かめられます。
- **導入の負担。** 依存関係はありません。単語の一覧は大きいので、ゲームで初めて必要になったときに読み込みます。

> **The word lists have licences of their own.** The code is MIT. The English
> list is from SCOWL, under a permissive licence whose notice must travel with it. **The Japanese list is derived from JMdict and is under
> [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): attribution
> and share-alike.** If you pass the Japanese list on, or a list made from it,
> you must credit JMdict and the EDRDG and share it under the same licence.
> [The word lists and their licences](#the-word-lists-and-their-licences--単語の一覧とそのライセンス) has
> the whole of it, and [NOTICE.md](./NOTICE.md) the notices.

> **単語の一覧には、それぞれのライセンスがあります。** コードは MIT です。英語の一覧は SCOWL をもとにしています。ライセンスは緩やかですが、ライセンス表示を一緒に配る必要があります。**日本語の一覧は JMdict をもとにしていて、[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)（表示・継承）です。** 日本語の一覧やそこから作った一覧を配るときは、JMdict と EDRDG のクレジットを表示し、同じライセンスにする必要があります。全文は[単語の一覧とそのライセンス](#the-word-lists-and-their-licences--単語の一覧とそのライセンス)に、ライセンス表示は [NOTICE.md](./NOTICE.md) にあります。

## Play in 30 seconds / 30秒で遊ぶ

```sh
npm install @johnmorrisdotca/kumimoji    # or pnpm add, or yarn add
```

```ts
import "@johnmorrisdotca/kumimoji/words";   // on a server or in a script: reads the lists from this package's files
import { deal, draw, generateKumimoji, isFinished, judgeWithWords, loadTileWords, mayDraw, placeFromHand, squareAt } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("english");
const dealt = generateKumimoji(3, "hard", 44);   // a hand of three, no wild tiles, seed 44: the smallest game there is
dealt.givens; // → "nwosy"

let play = deal(dealt.givens, 3);
play.hand; // → ["n", "w", "o"]
play = placeFromHand(play, 0, squareAt(0, 0));   // N
play = placeFromHand(play, 1, squareAt(0, 1));   // O
play = placeFromHand(play, 0, squareAt(0, 2));   // W

mayDraw(play, judgeWithWords(play.tiles, words)); // → true
play = placeFromHand(draw(play), 0, squareAt(0, -1));   // S, in front: the table has no edges
play = placeFromHand(draw(play), 0, squareAt(0, 3));    // Y
isFinished(play, judgeWithWords(play.tiles, words)); // → true
```

NOW, then SNOW, then SNOWY. And a table to play on, in a page:

NOW、次に SNOW、そして SNOWY ができます。ページに遊べるテーブルを置くには、次のようにします。

```js no-run
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

mountKumimoji(document.getElementById("table"), { language: "english", hand: 7 });
```

Or with nothing to install, [play a game in the demo](https://johnmorrisdotca.github.io/kumimoji/).

インストールせずに、[デモで遊ぶ](https://johnmorrisdotca.github.io/kumimoji/)こともできます。

## Who it is for / こんな方に

- **Games sites and apps.** The table in one call, or the rules under your own board.
  **ゲームのサイトやアプリ**向けです。テーブルを関数1回で置くことも、自分の盤の下でルールだけを使うこともできます。
- **Anybody building a tile word game.** Dealing, laying, wild tiles, trades,
  judging a grid, a table of players and a computer player, all tested.
  **タイルを使う単語ゲームを作る方**向けです。配る、並べる、ワイルド、交換、盤の判定、複数人のテーブル、コンピューターの相手があり、すべてテスト済みです。
- **Races and daily puzzles.** A seed deals one bag for everybody, and
  `checkKumimoji` checks a finished grid against it without searching.
  **競争や日替わりパズル**向けです。1つのシードから全員に同じ袋を配り、`checkKumimoji` は完成した盤を探索せずに確かめます。
- **Japanese.** A word game that plays in kana, with a list of 162,324 readings.
  **日本語**で遊びたい方向けです。162,324の読みを収めた一覧があり、かなで遊べます。

## Features / 特長

- **Dealt from a seed.** `generateKumimoji` lays a crossword first and deals its tiles, so every bag can be finished.
  **シードから配ります。** `generateKumimoji` は先にクロスワードを組み、そのタイルを配るので、どの袋も使い切れます。
- **English and Japanese.** 144 tiles in each: the English letters, or 45 base
  kana where が plays as か, ゃ as や and を as お. 110,316 English words and
  162,324 Japanese readings, of 2 to 15 tiles.
  **英語と日本語。** どちらも144枚です。英語はアルファベット、日本語は45種類の基本のかなで、「が」には「か」、「ゃ」には「や」、「を」には「お」のタイルを使います。英単語は110,316語、日本語の読みは162,324件で、2枚から15枚のものです。
- **Wild tiles** that take any letter or kana, read as that in every word.
  **ワイルドタイル**はどの文字やかなにもなり、関係するすべての単語でその文字として読みます。
- **Trades.** A tile you cannot use goes back for three.
  **交換。** 使えないタイルは、3枚と引き換えに戻せます。
- **Diagonals**, if chosen: every diagonal run of three or more must be a word
  too.
  **斜め**を選ぶと、3枚以上の斜めの並びもすべて単語でなければなりません。
- **Three lengths.** A short game, half the set, or all 144 tiles, or two English sets.
  **3つの長さ。** 短いゲーム、半分、144枚全部、または英語2セットです。
- **The rules as plain functions.** A game in progress is a value (`TilePlay`):
  `deal`, `placeFromHand`, `moveOnTable`, `liftToHand`, `draw` and `trade` return a new one.
  **ルールは普通の関数。** 対局中の状態は値（`TilePlay`）で、`deal`、`placeFromHand`、`moveOnTable`、`liftToHand`、`draw`、`trade` は新しい値を返します。
- **A table of two to eight** sharing one bag, with a last round, resigning,
  joining and leaving, kept as text, and a computer player for any seat.
  **2人から8人のテーブル**で1つの袋を使います。最後の1巡、投了、途中参加と退出、テキストでの保存があり、どの席もコンピューターにできます。
- **Help**, if chosen: the words the hand spells.
  **ヒント**を選ぶと、手札で作れる単語を示します。
- **A table to play on.** `mountKumimoji` plays a whole game alone in plain
  DOM, with saving and loading; `KumimojiBoard` draws a grid in React.
  **遊べるテーブル。** `mountKumimoji` は素の DOM でゲーム全体を動かし、保存と読み込みもできます。`KumimojiBoard` は React で盤を描きます。
- **A tag.** `<kumimoji-table>` is the same game in one element.
  **タグ。** `<kumimoji-table>` は同じゲームを1つの要素にしたものです。
- **One bag a day.** `kumimojiDailySeed(new Date())` is the same seed for everybody.
  **1日1つの袋。** `kumimojiDailySeed(new Date())` は誰にとっても同じシードです。
- **Played from a keyboard.** Arrow keys, Enter and Space; see [Accessibility](#accessibility--アクセシビリティ).
  **キーボードで遊べます。** 矢印キー、Enter、スペースキーを使います。[アクセシビリティ](#accessibility--アクセシビリティ)をご覧ください。
- **The table's words in English, Japanese and French**, and any other language by a
  table of your own. **Themeable**: every colour is a CSS variable.
  **テーブルの文言は英語、日本語、フランス語**で、自分で用意した文言の表を渡せば、ほかの言語も使えます。**テーマも変えられます。** 色はすべて CSS 変数です。

### What's in it / 収録画面

Each picture is the table the package draws, taken from [the demo](https://johnmorrisdotca.github.io/kumimoji/) with `pnpm screenshots:readme`, in light and dark, from a seeded game played by the package's own computer player.

どの画像も、パッケージが描くテーブルです。コンピューターの対戦相手がシードのゲームを進め、[デモ](https://johnmorrisdotca.github.io/kumimoji/)から `pnpm screenshots:readme` でライトとダークの両方を撮っています。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/english-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/english-desk-light.webp" alt="An English board on the green table: SYNDIC across with MAUP and PA crossing it, and U hanging under the N, drawn on a grid of empty squares that has no edge." width="400">
</picture>
<br><em><strong>English.</strong> 144 tiles, 110,316 words.</em>
<br><em><strong>英語。</strong> 144枚、110,316語です。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/kana-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/kana-desk-light.webp" alt="A Japanese board of kana tiles on the green table, a crossword of hiragana laid across and down on the grid of empty squares." width="400">
</picture>
<br><em><strong>Japanese kana.</strong> 45 base kana tiles, 162,324 readings.</em>
<br><em><strong>日本語のかな。</strong> 基本のかな45種類、読み162,324件です。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/not-a-word-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/not-a-word-desk-light.webp" alt="A board with two tiles side by side, N and W, each ringed in red, because the two make the run NW, which is not a word." width="400">
</picture>
<br><em><strong>A run that is not a word</strong> is ringed, and named under the table.</em>
<br><em><strong>単語でない並び</strong>は丸で囲み、テーブルの下に表示します。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/hand-of-eleven-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/hand-of-eleven-desk-light.webp" alt="A board partly built from a hand of eleven tiles, a larger crossword than a hand of seven makes, on the same green table." width="400">
</picture>
<br><em><strong>A hand of eleven.</strong> Hands are 3, 7 or 11.</em>
<br><em><strong>手札11枚。</strong> 手札は3枚、7枚、11枚から選びます。</em>
</td>
</tr>
</table>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/wild-tiles-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kumimoji/main/docs/images/wild-tiles-desk-light.webp" alt="A hand of seven tiles, E, T, U, P, L and L in cream and one gold tile with a black star, a wild tile that is any letter or kana the player gives it." width="500">
</picture>
<br><em><strong>A wild tile</strong> is the gold star in the hand: the player gives it a letter before it is laid.</em>
<br><em><strong>ワイルドタイル</strong>は手札の金色の星です。並べる前に文字を決めます。</em>
</p>

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install word-game@npm:@johnmorrisdotca/kumimoji
```

```ts no-check
import "word-game/words";
import { loadTileWords, generateKumimoji } from "word-game";
await loadTileWords("english");
console.log(generateKumimoji(7,"easy",42).seed);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/kumimoji
```

```sh
pnpm add @johnmorrisdotca/kumimoji
```

```sh
yarn add @johnmorrisdotca/kumimoji
```

A page with no bundler loads the table as a tag from a CDN, naming the major version so that a release that changes what you use is one you choose:

バンドラーを使わないページでは、テーブルをタグとして CDN から読み込みます。メジャーバージョンを指定するので、使い方が変わる更新は自分で選べます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kumimoji@1/dist/element-define.js"></script>
```

On a server or in a script, `import "@johnmorrisdotca/kumimoji/words"` first, so that the word lists are read from the package's files.

サーバーやスクリプトでは、先に `import "@johnmorrisdotca/kumimoji/words"` を実行して、単語の一覧をパッケージのファイルから読み込みます。

Kumimoji is five things, each usable without the others: **the rules**, plain
functions over plain values; **the word lists**, loaded when first needed;
**a table** you mount into any element; **the same table as a tag**,
`<kumimoji-table>`, for a page with no script of its own; and **React
components**.

Kumimoji は5つの部分からなり、それぞれ単独で使えます。普通の値を扱う普通の関数の**ルール**、必要になったら読み込む**単語の一覧**、任意の要素に置く**テーブル**、自分のスクリプトがないページ向けの**タグ** `<kumimoji-table>`、そして **React コンポーネント**です。

### As a tag / タグとして使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kumimoji@1/dist/element-define.js"></script>

<kumimoji-table language="english" hand="7" seed="2026"></kumimoji-table>
<kumimoji-table language="japanese" level="easy" seed="daily"></kumimoji-table>
```

The first is a game of English tiles dealt from a seed; the second is the
day's bag in kana. A table in a tag needs no framework and no bundler, and a
page with a framework can use it the same way. Every attribute is listed under
[The element](docs/REFERENCE.md#the-element--要素); the table fires `kumimoji-change` after each
change to the game and `kumimoji-finish` when it is won.

1つ目は英語タイルをシードから配るゲーム、2つ目はその日のかなの袋です。タグのテーブルはフレームワークもバンドラーも不要で、フレームワークを使うページでも同じように使えます。属性の一覧は[要素](docs/REFERENCE.md#the-element--要素)にあります。テーブルは変化のたびに `kumimoji-change`、勝ったときに `kumimoji-finish` を発火します。

### React

```jsx
import { useState } from "react";
import { KumimojiTable } from "@johnmorrisdotca/kumimoji/react";

export function App() {
  const [left, setLeft] = useState("");
  return (
    <>
      <KumimojiTable language="english" hand={7} onChange={({ play }) => setLeft(play.hand.length)} />
      <p id="left">{left}</p>
    </>
  );
}
```

`KumimojiTable` takes the table's options as props, plus any attribute for its
`<div>`. It mounts in the browser after the first render, so server rendering
draws an empty box and nothing needs a provider. In Next.js, use it from a
client component (`"use client"`). `KumimojiBoard` is the grid alone, for a
table of your own: see [The React components](docs/REFERENCE.md#the-react-components--react-コンポーネント).

`KumimojiTable` はテーブルのオプションを props で受け取り、`<div>` の属性も渡せます。最初の描画のあとブラウザーでマウントするので、サーバーでは空の枠を描き、プロバイダーは不要です。Next.js ではクライアントコンポーネント（`"use client"`）で使います。`KumimojiBoard` は自分のテーブル向けの盤だけです。[React コンポーネント](docs/REFERENCE.md#the-react-components--react-コンポーネント)をご覧ください。

### Vue

```vue
<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

const box = ref(null);
const left = ref("");
let table;
onMounted(() => {
  table = mountKumimoji(box.value, { language: "english", hand: 7, onChange: ({ play }) => (left.value = play.hand.length) });
});
onBeforeUnmount(() => table?.destroy());
</script>

<template>
  <div ref="box"></div>
  <p id="left">{{ left }}</p>
</template>
```

### Svelte

```svelte
<script>
  import { onMount } from "svelte";
  import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

  let box;
  let left = $state("");
  onMount(() => {
    const table = mountKumimoji(box, { language: "english", hand: 7, onChange: ({ play }) => (left = play.hand.length) });
    return () => table.destroy();
  });
</script>

<div bind:this={box}></div>
<p id="left">{left}</p>
```

The API alone, plain HTML, Angular, developer notes and the embed builder are in [Using Kumimoji](docs/USING.md).

API だけの利用、素の HTML、Angular、開発者向けの情報、埋め込みビルダーは[使い方の詳細](docs/USING.md)にあります。

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. The word lists are read from the package's files in Node, so nothing here uses a network.

実行できる TypeScript と JavaScript の例はすべて、ビルドしたパッケージに対して型を確認し、`pnpm test:readme` で実行します。`// →` の後は実際の出力です。Node では単語の一覧をパッケージのファイルから読むので、通信はしません。

### A page with nothing else / これだけのページ

Save this as a file and open it. The tag is the whole table: set-up, tiles, hand, clock, saving and loading.

ファイルに保存して開いてください。タグ1つがテーブル全体で、設定、タイル、手札、時計、保存と読み込みがあります。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A crossword race</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kumimoji@1/dist/element-define.js"></script>
<kumimoji-table language="english" hand="7" seed="daily"></kumimoji-table>
```

### Listen to the tag / タグのイベントを受け取る

The tag fires `kumimoji-change` after every change, with the game as it would be saved, and `kumimoji-finish` when the last tile is laid and every run is a word:

タグは変化のたびに、保存する形のゲームを付けて `kumimoji-change` を発火します。最後のタイルを置き、どの並びも単語になると `kumimoji-finish` を発火します。

```html
<kumimoji-table id="game" language="japanese" hand="7" seed="2026"></kumimoji-table>
<p id="note"></p>
<script type="module">
  import "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kumimoji@1/dist/element-define.js";

  const game = document.getElementById("game");
  game.addEventListener("kumimoji-change", (event) => {
    localStorage.setItem("kumimoji", JSON.stringify(event.detail.saved));
  });
  game.addEventListener("kumimoji-finish", (event) => {
    document.getElementById("note").textContent = `Done in ${Math.round(event.detail.elapsedMs / 1000)} seconds.`;
  });
</script>
```

### Deal the day's bag / 今日の袋を配る

`kumimojiDailySeed(date)` is the UTC date as a number, the same for everybody on earth, and the same number as Tane's `dailySeed`. Everybody who deals from it with the same settings gets the same bag in the same order:

`kumimojiDailySeed(date)` は UTC の日付を数にしたもので、世界中の誰でも同じ値です。Tane の `dailySeed` とも同じです。同じ設定で配れば、全員に同じ順番の同じ袋が配られます。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { generateKumimoji, kumimojiDay, kumimojiDailySeed, loadTileWords } from "@johnmorrisdotca/kumimoji";

await loadTileWords("english");
const now = new Date("2026-10-06T10:00:00Z");
kumimojiDay(now); // → "2026-10-06"
kumimojiDailySeed(now); // → 20261006
const dealt = generateKumimoji(7, "medium", kumimojiDailySeed(now));
dealt.givens.length; // → 40
dealt.givens.slice(0, 10); // → "ltlekac*rm"
```

The `*` is a wild tile, which takes any letter. The bag is one character a tile, in the order the tiles come out.

`*` はワイルドタイルで、どの文字にもなります。袋は1枚1文字で、出てくる順に並びます。

### Judge a grid / 盤を判定する

`judgeWithWords(tiles, words)` says what is wrong with a grid: the tiles in runs that are not words, and the tiles standing apart from the crossword. A table draws the first as a red ring and fades the second:

`judgeWithWords(tiles, words)` は盤の問題点を返します。単語でない並びのタイルと、クロスワードから離れたタイルです。テーブルは前者を赤い丸で囲み、後者を薄く表示します。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { decodeGrid, judgeWithWords, loadTileWords, squareAt } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("english");
const crossword = decodeGrid("cat/2o/2w")!;
judgeWithWords(crossword, words).sound; // → true

const scattered = new Map(crossword);
scattered.set(squareAt(4, 4), "x");                  // a tile that touches nothing
const verdict = judgeWithWords(scattered, words);
verdict.sound; // → false
[...verdict.apart]; // → ["4,4"]
```

### What the computer player would lay / コンピューターが並べる単語

`bestLaying(play, words)` finds the word the computer player lays from a hand and a table, with no randomness, so a turn replays exactly after a reload:

`bestLaying(play, words)` は、手札と盤からコンピューターの相手が並べる単語を、乱数を使わずに見つけます。再読み込みしても同じ手番になります。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { bestLaying, deal, generateKumimoji, loadTileWords, wordsInHand } from "@johnmorrisdotca/kumimoji";

const words = await loadTileWords("english");
const play = deal(generateKumimoji(7, "hard", 2026).givens, 7);
play.hand.join(""); // → "xbsnnny"
bestLaying(play, words)?.word; // → "by"
wordsInHand(play.hand, words); // → ["by"]
```

`wordsInHand` is the same list a player is offered as help when the game was set up with it.

`wordsInHand` は、ヒント付きで始めたゲームでプレイヤーに示すのと同じ一覧です。

### Check a race on a server / サーバーで競争を確かめる

Players racing a seed are dealt the same bag, so a server that is handed only the seed and a finished grid checks the whole game in time proportional to the grid, with no search:

同じシードで競う人には同じ袋が配られるので、サーバーはシードと完成した盤だけで、探索せずにゲーム全体を確かめられます。

```ts
import "@johnmorrisdotca/kumimoji/words";
import { checkKumimoji, generateKumimoji, loadTileWords } from "@johnmorrisdotca/kumimoji";

await loadTileWords("english");
const dealt = generateKumimoji(3, "hard", 44);
checkKumimoji(3, dealt.givens, "snowy", { level: "hard" }); // → { ok: true }
checkKumimoji(3, dealt.givens, "snows", { level: "hard" }); // → { ok: false, reason: "the grid does not use exactly the tiles of the bag", code: "grid-not-the-bag" }
```

More examples (points, options and colours) are in [Using Kumimoji](docs/USING.md#more-examples--そのほかの例).

得点、オプション、色の例は[使い方の詳細](docs/USING.md#more-examples--そのほかの例)にあります。

## How to play / 遊び方

<!-- moved: docs/PLAY.md -->

Draw, lay and trade tiles until your crossword is sound: [the rules, moves and table of players](docs/PLAY.md#how-to-play--遊び方).

クロスワードができるまで、タイルを引き、並べ、交換します。[ルール、手、複数人のテーブル](docs/PLAY.md#how-to-play--遊び方)をご覧ください。

## Keeping a game, export and import / ゲームの保存、書き出し、読み込み

<!-- moved: docs/PLAY.md -->

A game is kept as its set-up, seed and progress, as JSON or text: [keeping a game](docs/PLAY.md#keeping-a-game-export-and-import--ゲームの保存書き出し読み込み).

ゲームは設定、シード、進み具合を JSON かテキストで保存します。[ゲームの保存](docs/PLAY.md#keeping-a-game-export-and-import--ゲームの保存書き出し読み込み)をご覧ください。

## The word lists and their licences / 単語の一覧とそのライセンス

**The code of this package is MIT. The two word lists are other people's
work, under their own terms**, and [NOTICE.md](./NOTICE.md) sets the notices
out in full. It is shipped in the package, and each list's own file opens
with its notice too.

**このパッケージのコードは MIT です。2つの単語の一覧はほかの人の著作物で、それぞれの条件があります。** ライセンス表示の全文は [NOTICE.md](./NOTICE.md) にあります。このファイルはパッケージに同梱され、各一覧のファイルの冒頭にも表示があります。

| List / 一覧 | What it is / 内容 | Where it comes from / 出典 | Terms / 条件 |
| --- | --- | --- | --- |
| English, `dist/words.en.data.js` | 110,316 words of 2 to 15 letters, English and American spellings<br>2文字から15文字の英単語110,316語で、英米の両方の綴りを含みます | [SCOWL](http://wordlist.aspell.net/) 2020.12.07, sizes 10 to 70 | © 2000–2018 Kevin Atkinson and the authors of the lists SCOWL is built from. Permission to use, copy, modify, distribute and sell for any purpose, **provided the copyright notice appears in all copies, and both it and the permission notice in supporting documentation**. No share-alike.<br>© 2000–2018 Kevin Atkinson と、SCOWL のもとになった一覧の作者に著作権があります。どの目的でも使用、複製、改変、配布、販売ができます。**すべての複製に著作権表示を入れ、付属の文書に著作権表示と許諾表示の両方を入れることが条件です。** 継承の義務はありません。 |
| Japanese, `dist/words.ja.data.js` | 162,324 hiragana readings of 2 to 15 kana, each spelt in the 45 base kana of the tiles<br>2文字から15文字のひらがなの読み162,324件で、タイルの基本のかな45種類で綴ります | [JMdict](https://www.edrdg.org/jmdict/j_jmdict.html), release 2026-11-04, of the Electronic Dictionary Research and Development Group | **[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)**, with the [EDRDG's conditions](https://www.edrdg.org/edrdg/licence.html). **Attribution is required, and the list, or anything made from it, may be passed on only under the same licence.**<br>**CC BY-SA 4.0** と EDRDG の条件です。**出典の表示が必要で、この一覧やそこから作ったものは同じライセンスでしか配れません。** |

What that means for a project that uses this package:

このパッケージを使うプロジェクトにとっての意味は次のとおりです。

- **Using the package in a site or an app**, MIT code and all, asks for the
  notices: keep `NOTICE.md` with the package, and where your project lists its
  credits, credit SCOWL, and JMdict and the EDRDG.
  **サイトやアプリでパッケージを使う**場合は、表示が必要です。`NOTICE.md` をパッケージと一緒に残し、クレジット欄に SCOWL、JMdict、EDRDG を表示してください。
- **The Japanese list is share-alike.** If you copy it, change it, or make a
  list of your own from it, and pass that on, it stays under CC BY-SA 4.0 and
  says where it came from. The code stays MIT.
  **日本語の一覧は継承が必要です。** 複製、変更、そこから作った一覧を配る場合は CC BY-SA 4.0 のままにし、出典を示します。コードは MIT のままです。
- **If you need only one list**, load only that one: each is a file of its
  own, nothing else in the package carries a word, and a page fetches a list
  only when it deals a game in that language.
  **一覧が1つだけ必要なら**、それだけを読み込んでください。一覧はそれぞれ別のファイルで、ほかの部分に単語はなく、ページはその言語のゲームを配るときだけ読み込みます。

This is a description, not legal advice; the licences themselves are what
hold.

これは説明であり、法律の助言ではありません。効力があるのはライセンスの本文です。

A real word the table calls "not a word", or a word it accepts that it should
not: open a [*word list*](https://github.com/johnmorrisdotca/kumimoji/issues/new?template=word-list.md)
issue. The lists are not edited by hand.

正しい単語が「単語ではない」とされる場合や、受け付けるべきでない単語がある場合は、[*word list*](https://github.com/johnmorrisdotca/kumimoji/issues/new?template=word-list.md) の issue を開いてください。一覧は手で編集しません。

Loading a list on a page or a server is in [Using Kumimoji](docs/USING.md#loading-them--読み込み方).

ページやサーバーでの読み込み方は[使い方の詳細](docs/USING.md#loading-them--読み込み方)にあります。

## Guides / ガイド

| Guide / ガイド | Covers / 内容 |
| --- | --- |
| [Using Kumimoji / 使い方の詳細](docs/USING.md) | API, HTML, Angular, more examples<br>API、HTML、Angular、そのほかの例 |
| [Playing / 遊び方](docs/PLAY.md) | Rules, moves, players and saved games<br>ルール、手、複数人、保存 |
| [Reference / リファレンス](docs/REFERENCE.md) | API, element, React, theming, limits<br>API、要素、React、テーマ、上限 |
| [Access and languages / 対応状況](docs/ACCESS.md) | Accessibility, browsers, languages<br>アクセシビリティ、ブラウザー、言語 |
| [The project / プロジェクト](docs/PROJECT.md) | Roadmap, architecture, name, development<br>予定、仕組み、名前、開発 |
| [The API in full](docs/API.md) · [React](docs/react.md) · [Embedding](docs/embeds.md) | Long tables, props and embeds<br>長い表、props、埋め込み |
| [Getting started](docs/guides/getting-started.md) · [日本語](docs/guides/ja/getting-started.md) | The first guide of the documentation site<br>ドキュメントサイトの最初のガイド |

## API

<!-- moved: docs/REFERENCE.md -->

The [API index](https://johnmorrisdotca.github.io/kumimoji/api.html) lists every export. Entries, the first calls, the table, the element and React are in [the reference page](docs/REFERENCE.md#api), and the long tables in [docs/API.md](docs/API.md).

[API 一覧](https://johnmorrisdotca.github.io/kumimoji/api.html)にはすべてのエクスポートがあります。エントリー、最初に覚える関数、テーブル、要素、React は[リファレンス](docs/REFERENCE.md#api)に、長い表は [docs/API.md](docs/API.md) にあります。

## Theming / テーマ

<!-- moved: docs/REFERENCE.md -->

Every colour is a CSS variable: [every variable](docs/REFERENCE.md#theming--テーマ).

色はすべて CSS 変数です。[変数の一覧](docs/REFERENCE.md#theming--テーマ)をご覧ください。

## Limits / 上限

<!-- moved: docs/REFERENCE.md -->

Hands, words, grids, players and seeds: [the limits](docs/REFERENCE.md#limits--上限).

手札、単語、盤、人数、シードの[上限](docs/REFERENCE.md#limits--上限)をご覧ください。

## Accessibility / アクセシビリティ

<!-- moved: docs/ACCESS.md -->

A keyboard plays it and changes are spoken: [accessibility](docs/ACCESS.md#accessibility--アクセシビリティ).

キーボードで遊べ、変化は読み上げられます。[アクセシビリティ](docs/ACCESS.md#accessibility--アクセシビリティ)をご覧ください。

## Browser support / 対応ブラウザー

<!-- moved: docs/ACCESS.md -->

Current Chrome, Edge, Firefox and Safari; the rules run in Node 22 and later: [details](docs/ACCESS.md#browser-support--対応ブラウザー).

現行の Chrome、Edge、Firefox、Safari で動き、ルールは Node 22 以降で動きます。[詳細](docs/ACCESS.md#browser-support--対応ブラウザー)をご覧ください。

## Languages / 言語

<!-- moved: docs/ACCESS.md -->

Tiles in English or kana; words in English, Japanese or French. Japanese is not yet reviewed by a native reader: [languages](docs/ACCESS.md#languages--言語).

タイルは英字かかな、文言は英語、日本語、フランス語です。日本語は母語とする人の確認をまだ受けていません。[言語](docs/ACCESS.md#languages--言語)をご覧ください。

## The command line / コマンドライン

<!-- moved: docs/ACCESS.md -->

There is none, on purpose: [why](docs/ACCESS.md#the-command-line--コマンドライン).

意図して用意していません。[理由](docs/ACCESS.md#the-command-line--コマンドライン)をご覧ください。

## Roadmap / 今後の予定

<!-- moved: docs/PROJECT.md -->

More tile languages, typing to lay a tile and more: [roadmap](docs/PROJECT.md#roadmap--今後の予定).

タイルの言語の追加、文字入力で並べる機能などの[今後の予定](docs/PROJECT.md#roadmap--今後の予定)をご覧ください。

## Architecture / 仕組み

<!-- moved: docs/PROJECT.md -->

Pure rules, lazy word lists and separate entries: [architecture](docs/PROJECT.md#architecture--仕組み). The file tree is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

ルールは純粋で、単語の一覧は必要になったときに読み込み、エントリーは分かれています。[仕組み](docs/PROJECT.md#architecture--仕組み)をご覧ください。ファイルの構成は [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) にあります。

<a name="the-name"></a>

## The name / 名前の由来

<!-- moved: docs/PROJECT.md -->

*Kumimoji* (組み文字) means letters put together: [more](docs/PROJECT.md#the-name--名前の由来).

*Kumimoji*（組み文字）は、文字を組み合わせるという意味です。[詳しく](docs/PROJECT.md#the-name--名前の由来)をご覧ください。

## Where it comes from, and where it is used / 由来と利用例

Kumimoji was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. It is
[the Kumimoji played there](https://itsutsu.com/games/kumimoji): alone, in
races, round one device and across several.

Kumimoji は [Itsutsu](https://itsutsu.com) のために作りました。ボードゲーム、パズル、カードゲーム、さいころのゲームを自分のペースで遊べるサイトです。*Itsutsu*（五つ）は、サイトの始まりだった五目並べにちなみます。[そこで遊べる Kumimoji](https://itsutsu.com/games/kumimoji) は、1人でも競争でも遊べます。1台の端末を回して遊ぶことも、複数の端末で遊ぶこともできます。

### Used by / 利用例

- [Itsutsu](https://itsutsu.com), for its game of Kumimoji: its rules, its
  word lists and its computer player.
  [Itsutsu](https://itsutsu.com) の組み文字ゲームは、このパッケージのルール、単語の一覧、コンピューターの相手を使っています。

That is the whole list so far. Using Kumimoji in something? Open an
[*Add my project*](https://github.com/johnmorrisdotca/kumimoji/issues/new?template=add-my-project.md)
issue and we will add you.

今のところ一覧はこれだけです。Kumimoji を使ったものがあれば、[*Add my project*](https://github.com/johnmorrisdotca/kumimoji/issues/new?template=add-my-project.md) の issue を開いてください。この一覧に追加します。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Kumimoji is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Kumimoji は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Kumimoji.** All the demos share one header and footer and link to each other.

**このパッケージは Kumimoji です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

<!-- moved: docs/PROJECT.md -->

Run `pnpm check`. The commands are in [Development](docs/PROJECT.md#development--開発).

`pnpm check` を実行してください。コマンドは[開発](docs/PROJECT.md#development--開発)にあります。

## Contributing / コントリビューション

See [CONTRIBUTING.md](./CONTRIBUTING.md). In short: run `pnpm check` before you push (see [Development](#development--開発)).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。push する前に `pnpm check` を実行してください（[開発](#development--開発)）。

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). A way to make a check or a deal run for long, or markup that gets out of the drawing, is for the [security policy](./SECURITY.md), not a public issue.

[行動規範](./CODE_OF_CONDUCT.md)を守ってください。確認や配る処理を長時間動かす方法や、描画の外に出るマークアップを見つけた場合は、公開の issue ではなく[セキュリティ方針](./SECURITY.md)に従ってください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

The latest release, 1.7.2, stops buttons, tabs and other controls being selected as text when they are pressed or dragged, and keeps a loaded finished game's time exact.

最新のリリース 1.7.2 では、終わったゲームを読み込んでも、かかった時間が変わらないようにし、ボタンやタブなどを押したりドラッグしたりしても、文字が選択されないようにしました。

## Licence / ライセンス

The code is [MIT](./LICENSE) © John Morris.

コードのライセンスは [MIT](./LICENSE) です（© John Morris）。

The word lists are other people's work, under their own terms, set out in
[The word lists and their licences](#the-word-lists-and-their-licences--単語の一覧とそのライセンス) and in
full in [NOTICE.md](./NOTICE.md):

単語の一覧はほかの人の著作物で、それぞれの条件があります。[単語の一覧とそのライセンス](#the-word-lists-and-their-licences--単語の一覧とそのライセンス)と [NOTICE.md](./NOTICE.md) をご覧ください。

- **English**: from [SCOWL](http://wordlist.aspell.net/), © Kevin Atkinson and
  others, under a permissive licence whose notice travels with the lists.
  **英語**：[SCOWL](http://wordlist.aspell.net/) の一覧です。緩やかなライセンスで、ライセンス表示を一覧と一緒に配る必要があります。
- **Japanese**: readings derived from
  [JMdict](https://www.edrdg.org/jmdict/j_jmdict.html), © the Electronic
  Dictionary Research and Development Group, under
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The
  Japanese list (`src/words.ja.data.ts`, shipped as `dist/words.ja.data.js`)
  is shared under the same licence.
  **日本語**：[JMdict](https://www.edrdg.org/jmdict/j_jmdict.html) をもとにした読みで、[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) です。日本語の一覧（`src/words.ja.data.ts`、配布時は `dist/words.ja.data.js`）も同じライセンスで公開しています。
