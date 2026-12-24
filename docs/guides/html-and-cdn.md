---
title: Plain HTML and CDNs
section: how-to
order: 20
description: Put a table on a plain page with one module script from jsDelivr or unpkg.
---

A page needs no build step: one module script from a CDN defines the `<kumimoji-table>` element, and the tag deals a game you can play.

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

## Notes

- Use `<script type="module">`. The package is ES modules.
- The address names the major version (`@1`), so a new major version never replaces yours by itself.
- The word list is fetched as a file of its own when the table is dealt.
- The demo's "Put it in your page" writes the tag for the tiles, hand and wilds you choose.
