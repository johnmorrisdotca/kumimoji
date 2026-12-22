# The project / プロジェクト

Back to the [README](../README.md).

[README](../README.md) に戻る。

## Roadmap / 今後の予定

- More languages for the tiles, each from a real dictionary of that language.
  タイルの言語の追加。それぞれ本物の辞書を使います。
- Typing a letter to lay that tile, in the plain-DOM table, which is
  otherwise played from a keyboard.
  素の DOM のテーブルで、文字を入力してタイルを置く機能。今はキーボードでの移動で操作します。
- A table of players in plain DOM, beside the game alone.
  1人用と並ぶ、素の DOM の複数人テーブル。
- A computer player at three strengths.
  3段階の強さのコンピューターの相手。
- Word definitions for a finished crossword.
  完成したクロスワードの単語の意味。
- A Vue wrapper, beside the React one and the tag.
  React とタグに並ぶ Vue のラッパー。

Left out on purpose: play between devices, which needs a server (a table is
kept as text made to be sent, and Itsutsu sends it; the sending is yours); a
command line; CSV; and any name, art or wording of a published game. Kumimoji
runs from a static page and costs nothing to host.

意図して入れないもの：サーバーが必要な端末間の対戦（テーブルは送れるテキストで保存でき、Itsutsu はそれを送っています。送る部分は自分で用意します）、コマンドライン、CSV、市販ゲームの名前、絵、文章。Kumimoji は静的なページで動き、ホスティングに費用はかかりません。

## Architecture / 仕組み

The rules are plain functions over plain data with no DOM: a game is a value,
every move returns the next one, and the same seed deals the same bag in every
browser. Word lists are loaded only when a game opens, and the table is its own
entry (`/ui` for plain DOM, `/element` for a tag, `/react` for React), so a page that wants only the
rules carries none of it. A computer player is pure too, so its turn replays
exactly after a reload.

ルールは DOM を使わず素のデータを扱う普通の関数です。ゲームは値で、どの手も次の値を返し、同じシードはどのブラウザーでも同じ袋を配ります。単語の一覧はゲームを開くときだけ読み込み、テーブルは専用のエントリー（素の DOM は `/ui`、タグは `/element`、React は `/react`）なので、ルールだけのページは含みません。コンピューターの相手も純粋なので、再読み込み後も同じ手番になります。

The file-by-file tree is in [docs/ARCHITECTURE.md](ARCHITECTURE.md): the rules (`grid`, `judge`, `play`, `generate`, `check`), the table of players (`party*`), the computer player (`computer*`), the Japanese tiles (`kana`), the word lists (`words*`), and the three faces (`ui`, `element`, `react`). Tests sit beside the code they test (`*.test.ts`). `scripts/` builds the demo
and checks the package as npm packs it, `demo/` is the page published on
GitHub Pages, and `table/` taps it in real browsers.

ファイルごとの構成は [docs/ARCHITECTURE.md](ARCHITECTURE.md) にあります。ルール（`grid`、`judge`、`play`、`generate`、`check`）、複数人のテーブル（`party*`）、コンピューターの相手（`computer*`）、日本語のタイル（`kana`）、単語の一覧（`words*`）、3つの表示（`ui`、`element`、`react`）です。テストは対象のコードの隣にあります（`*.test.ts`）。`scripts/` はデモを作って配布パッケージを確かめ、`demo/` は GitHub Pages のページ、`table/` は実際のブラウザーでタップします。

## The name / 名前の由来

*Kumimoji* (組み文字) is made of *kumi* (組み, from 組む, to put together or
assemble) and *moji* (文字, a letter or character): letters put together,
which is what a player does with the tiles. Say it in four even beats:
ku-mi-mo-ji. In Japanese printing the same word names something else, several
characters set together in the space of one; the game borrows only its plain
sense.

*Kumimoji*（組み文字）は「組む」の *kumi* と、文字の *moji* からできています。文字を組み合わせる、つまりプレイヤーがタイルでしていることです。ku-mi-mo-ji の4拍で発音します。日本の印刷では、数文字を1文字分にまとめることを指しますが、このゲームは言葉の素直な意味だけを借りています。

## Development / 開発

```sh
pnpm install --frozen-lockfile
pnpm check             # Biome, TypeScript, build, coverage and package checks
pnpm test:coverage     # Vitest with V8 coverage floors and an HTML report
pnpm test:table        # Playwright, screenshot comparisons and axe accessibility checks
pnpm test:package      # pack it as npm does, install it and import every entry
pnpm test:frameworks   # the six framework examples, built from the packed tarball and played
pnpm test:readme       # every TypeScript and JavaScript example in this README, type-checked and run
pnpm site              # build the demo into ./site
pnpm screenshots:readme  # retake the README's pictures (builds the demo first)
```

`pnpm lint` runs Biome. The Vitest coverage floors may only rise. CI checks the desktop screenshots using the pinned Linux Playwright image. The README pictures are in `docs/images`, outside the npm tarball.

`pnpm lint` は Biome を実行します。`pnpm check` は型、ビルド、パッケージに加え、Vitest のカバレッジ下限を確認します。`pnpm test:table` は Playwright で画面の比較と axe によるアクセシビリティ検査を行います。
