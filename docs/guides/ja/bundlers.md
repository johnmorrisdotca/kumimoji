---
title: Vite と webpack
section: how-to
order: 22
description: パッケージを入れて、Vite や webpack のプロジェクトでテーブルを使って遊びます。
---

インストールします。

```sh
npm install @johnmorrisdotca/kumimoji
```

## Vite

HTML ファイル：

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kumimoji with Vite</title>
  </head>
  <body>
    <div id="table" style="max-width: 480px"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

スクリプト：

```ts no-check
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

// <div id="table" style="max-width: 480px"></div>
mountKumimoji(document.getElementById("table")!, { language: "english", hand: 7, level: "medium", keep: false });
```

## webpack

スクリプトが自分で表示先を作るので、表示先の HTML をページに書く必要はありません。

```js no-check
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountKumimoji(box, { language: "english", hand: 7, level: "medium", keep: false });
```

設定ファイル：

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
