// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's
// shared header and footer, with the family's stylesheet, Kumimoji's own, the page's script and the
// compiled library beside it, word lists, notices and all.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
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
const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));
const footer = familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href });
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
  footer,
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
  .replace("<!--setup-->", () => setup)
  .replace("<!--tries-->", () =>
    tries
      .map(
        ([name, code]) =>
          `<li><button type="button" data-try="${name}"><code>${code.replace(/"/g, "&quot;")}</code><span data-say="try${name[0].toUpperCase()}${name.slice(1)}"></span></button></li>`,
      )
      .join("\n          "),
  )
  .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => parts[key]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
copyFamilyCss("site");
// The lists' notices go where the lists go.
cpSync("NOTICE.md", "site/NOTICE.md");
cpSync("LICENSE", "site/LICENSE");
writeFileSync("site/index.html", withFamilyTabs(page, { id, api: "api.html" }));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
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
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer,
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
    .replace("<!--frame:credits-->", () => pageCreditsHtml({ en: [credits.en], ja: [credits.ja] }, { href: credits.href }))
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
