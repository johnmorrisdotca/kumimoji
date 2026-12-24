---
title: 素の HTML と CDN
section: how-to
order: 20
description: jsDelivr か unpkg のモジュールスクリプト1つで、普通の HTML ページにテーブルを置きます。
---

ビルドは必要ありません。CDN のモジュールスクリプト1つで `<kumimoji-table>` 要素が使えるようになり、タグを書くと遊べるゲームが配られます。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kumimoji from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kumimoji@1/dist/element-define.js"></script>
<kumimoji-table language="english" hand="7" level="medium" width="480" keep="false"></kumimoji-table>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kumimoji from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/kumimoji@1/dist/element-define.js"></script>
<kumimoji-table language="english" hand="7" level="medium" width="480" keep="false"></kumimoji-table>
  </body>
</html>
```

## 補足

- `<script type="module">` を使います。このパッケージは ES モジュールです。
- アドレスにはメジャーバージョン（`@1`）が入っているので、新しいメジャーバージョンに勝手に切り替わることはありません。
- 単語リストは、ゲームを配るときに別のファイルとして読み込まれます。
- デモの「自分のページに入れる」では、タイル、手札、ワイルドを選んで、それに合ったタグを作れます。
