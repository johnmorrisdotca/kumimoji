---
title: In an iframe
section: how-to
order: 21
description: Show a playable table in another site with one iframe.
---

The embed page deals one game from what its address says. It needs no script on your page.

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

| Setting | Values | Without it |
| --- | --- | --- |
| `language` | `english`, `japanese` | English |
| `hand` | `3`, `7`, `11` | 7 |
| `level` | `easy`, `medium`, `hard` | medium |
| `width` | 100 to 2000 pixels | 480 |
| `lang` | `en`, `ja`, `fr` | English |

See [crossword-table embeds](../embeds.md) for every setting.
