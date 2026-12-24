// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's
// shared header and footer, with the family's stylesheet, Kumimoji's own, the page's script and the
// compiled library beside it, word lists, notices and all.
import { appendFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";
import { copyFamilyCss } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "kumimoji";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='70' font-size='60' text-anchor='middle' fill='%23f3efe4'%3E組%3C/text%3E%3C/svg%3E";

/** One segmented choice of the set-up row: its label, each button's setting and words, and a line for the Help switch in both languages. */
const choice = (say, buttons, [en, ja]) => `<div class="fam-row" data-help-en="${en}" data-help-ja="${ja}">
          <span class="fam-label" data-say="${say}"></span>
          <fieldset class="fam-seg" data-say-label="${say}">
            ${buttons.map(([set, word]) => `<button type="button" data-set="${set}"${word.say === undefined ? `>${word.text}` : ` data-say="${word.say}">`}</button>`).join("")}
          </fieldset>
        </div>`;

const tries = [
  ["small", `hand: 3, level: "hard", seed: 44`],
  ["kana", `language: "japanese"`],
  ["seed", `seed: 2026`],
  ["full", `hand: 11, gameLength: "full"`],
  ["diagonals", `diagonals: true`],
];

/** What the family's card shows, for a reader who cannot see it (the README's top picture says the same). */
const ALT = "Kumimoji: letter tiles laid in a crossword by the package's own computer player.";

const names = { name: "Kumimoji 組み文字", nameJa: "組み文字 Kumimoji" };
/** The header line of a page: the package's name and what the page shows. */
const headerOf = (what, whatJa, description, descriptionJa) =>
  pageHeaderHtml({
    en: { name: names.name, what, description },
    ja: { name: names.nameJa, what: whatJa, description: descriptionJa },
  });
const credits = pageCreditsHtml(
  {
    en: [
      "The English words are from SCOWL. The Japanese words are derived from JMdict, the property of the Electronic Dictionary Research and Development Group, and are used under CC BY-SA 4.0.",
    ],
    ja: [
      "英語の単語は SCOWL によるものです。日本語の単語は、Electronic Dictionary Research and Development Group の JMdict をもとにしており、CC BY-SA 4.0 のもとで利用しています。",
    ],
  },
  { href: "https://github.com/johnmorrisdotca/kumimoji/blob/main/NOTICE.md" },
);
const scripts = `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`;
const parts = {
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
const head = `${familyHead({
  id,
  title: "Kumimoji 組み文字 — Crossword tile game in English and Japanese",
  description:
    "Build one crossword from every tile in the bag, in English or in Japanese kana: lay tiles as words that cross, draw when every run is a word, and race the clock. Free and open source.",
  ogTitle: "Kumimoji 組み文字 — Crossword tile game in English and Japanese",
  ogDescription: "Build one crossword from every tile in the bag, in English or Japanese.",
})}
    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}
    <link rel="icon" href="${ICON}" />`;
const setup = [
  choice(
    "words",
    [
      ["language=english", { say: "english" }],
      ["language=japanese", { say: "japanese" }],
    ],
    [
      "Choose the tiles in the bag: English letters, or Japanese kana. It takes effect when you press New game.",
      "袋に入れるタイルを選びます（英語の文字か、日本語のかな）。「新しいゲーム」を押すと反映されます。",
    ],
  ),
  choice(
    "hand",
    [
      ["hand=7", { text: "7" }],
      ["hand=11", { text: "11" }],
    ],
    [
      "How many tiles you hold at a time: 7 or 11. It takes effect when you press New game.",
      "手元に持つタイルの枚数です（7枚か11枚）。「新しいゲーム」を押すと反映されます。",
    ],
  ),
  choice(
    "wilds",
    [
      ["level=easy", { say: "easy" }],
      ["level=medium", { say: "medium" }],
      ["level=hard", { say: "hard" }],
    ],
    [
      "How many wild tiles are in the bag: most, some or none. A wild stands for any letter. It takes effect when you press New game.",
      "袋に入れるワイルドタイル（どの文字にもなるタイル）の量です（多め・少し・なし）。「新しいゲーム」を押すと反映されます。",
    ],
  ),
].join("\n        ");
const page = readFileSync("demo/index.html", "utf8")
  .replace("<!--family:head-->", () => head)
  .replace("<!--frame:header-->", () =>
    headerOf(
      "Crossword game",
      "クロスワードゲーム",
      "Lay letter tiles in a crossword, in your browser.",
      "文字のタイルを並べて、ブラウザーでクロスワードを作ります。",
    ),
  )
  .replace("<!--setup-->", () => setup)
  .replace("<!--tries-->", () =>
    tries
      .map(
        ([name, code]) =>
          `<li><button type="button" data-try="${name}"><code>${code.replace(/"/g, "&quot;")}</code><span data-say="try${name[0].toUpperCase()}${name.slice(1)}"></span></button></li>`,
      )
      .join("\n          "),
  )
  .replace("<!--frame:credits-->", () => credits)
  .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => parts[key]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
// The docs builder copies this stylesheet too. The light paper needs darker muted text for WCAG AA.
appendFileSync(copyFamilyCss("site"), `
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) { --muted: #62675f; }
}
:root[data-theme="light"] { --muted: #62675f; }
kazoku-page-header { margin-bottom: 12px; }
header .intro { flex: 1 1 0; min-height: 5.25rem; }
@media (max-width: 1279px) { header .intro { min-height: 6.5rem; } }
@media (max-width: 999px) { header .intro { flex-basis: 100%; min-height: 5.75rem; } }
@media (max-width: 699px) { header .intro { min-height: 6.5rem; } }
@media (max-width: 599px) { header .intro { min-height: 8rem; } }
@media (max-width: 480px) { header nav a { padding: 0 2px; } header kazoku-menu.fam-menu::part(opener) { padding: 0 8px; } }
@media (max-width: 359px) {
  header .intro { min-height: 9.5rem; }
  header nav { gap: 2px; }
  header nav a { font-size: 0.8rem; }
  header kazoku-menu.fam-menu::part(opener) { padding: 0 6px; }
}
header .name a { white-space: nowrap; }
.card { margin-top: 24px; border: 1px solid var(--rule); border-radius: var(--radius); background: var(--surface); }
.card h2 { font-size: 1.05rem; }
.card p { color: var(--muted); font-size: 0.9rem; }
.card ~ kazoku-page-credits { display: block; margin-top: 24px; }
.embed-options { display: grid; gap: 8px; }
.embed-options fieldset, .setup fieldset { min-inline-size: 0; margin: 0; }
`);
// The lists' notices go where the lists go.
cpSync("NOTICE.md", "site/NOTICE.md");
cpSync("LICENSE", "site/LICENSE");
writeFileSync("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync(
  "site/api.html",
  apiPage({
    id,
    name: "Kumimoji",
    icon: ICON,
    header: headerOf(
      "API reference",
      "API リファレンス（英語）",
      "Every export of the Kumimoji package, with its signature and its documentation.",
      "Kumimoji パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
    ),
    credits,
  }),
);
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Kumimoji · build a crossword embed",
    description: "Choose tiles and a seed, preview a crossword table and copy the embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8")
    .replace("<!--frame:header-->", () =>
      headerOf(
        "Embed builder",
        "埋め込みコードの作成",
        "Choose tiles and a seed and copy the embed code.",
        "タイルとシードを選び、埋め込みコードをコピーできます。",
      ),
    )
    .replace("<!--frame:credits-->", () => credits)
    .replace("<!--family:head-->", () => builderParts.head)
    .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);
cpSync("demo/embed", "site/embed", { recursive: true });
for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);

writeFileSync(
  "site/embed/index.html",
  readFileSync("demo/embed/index.html", "utf8").replace("<!--frame:credits-->", () =>
    pageCreditsHtml(
      {
        en: ["Kumimoji. Words: SCOWL, JMdict (EDRDG, CC BY-SA 4.0)."],
        ja: ["Kumimoji。単語は SCOWL と JMdict（EDRDG、CC BY-SA 4.0）。"],
      },
      { href: "https://johnmorrisdotca.github.io/kumimoji/", embed: true },
    ),
  ),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
