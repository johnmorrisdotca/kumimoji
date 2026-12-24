---
title: iframe で埋め込む
section: how-to
order: 21
description: iframe 1つで、ほかのサイトに遊べるテーブルを表示します。
---

埋め込みページは、アドレスの指定に合わせてゲームを1つ配ります。あなたのページにスクリプトは必要ありません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kumimoji in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/kumimoji/embed/?language=english&amp;hand=7&amp;level=medium&amp;width=480&amp;lang=en&amp;keep=false"
  title="Kumimoji"
  width="480"
  height="780"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

| 設定 | 指定できる値 | 指定しない場合 |
| --- | --- | --- |
| `language` | `english`、`japanese` | 英語 |
| `hand` | `3`、`7`、`11` | 7 |
| `level` | `easy`、`medium`、`hard` | medium |
| `width` | 100〜2000ピクセル | 480 |
| `lang` | `en`、`ja`、`fr` | 英語 |

すべての設定は[テーブルの埋め込み（英語）](../../embeds.md)をご覧ください。
