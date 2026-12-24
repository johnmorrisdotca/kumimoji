---
title: TypeScript と Node
section: how-to
order: 24
description: 型を使いながら、ページのないサーバーでゲームを配って確かめます。
---

ルールはページがなくても使えます。サーバーは、同じシードから、プレイヤーのブラウザーと同じ袋を配れます。

## TypeScript

```ts no-check
import { deal, generateKumimoji } from "@johnmorrisdotca/kumimoji";
import { loadTileWordsFromModule } from "@johnmorrisdotca/kumimoji/words";

await loadTileWordsFromModule("english");
const dealt = generateKumimoji(3, "hard", 44);
const play = deal(dealt.givens, dealt.size);
console.log(dealt.seed);
console.log(play.hand.length);

// @ts-expect-error a seed is a number, not a word
const wrong: number = "two";
console.log(typeof wrong);
```

## Node

```js no-check
// A server deals the same bag from the same seed. No DOM, no browser globals.
import { deal, generateKumimoji } from "@johnmorrisdotca/kumimoji";
import { loadTileWordsFromModule } from "@johnmorrisdotca/kumimoji/words";

await loadTileWordsFromModule("english");
const dealt = generateKumimoji(3, "hard", 44);
const play = deal(dealt.givens, dealt.size);
console.log(dealt.seed);
console.log(play.hand.length);
```
