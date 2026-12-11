import { KUMIMOJI_EMBED_OPTION_KEYS, KumimojiTable } from "./dist/element.js";
import { embedDay } from "./dist/embed-day.js";
import { KUMIMOJI_HANDS, KUMIMOJI_VERSION } from "./dist/index.js";
import "./dist/element-define.js";
import { FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";

const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pageDocs: "Docs",
    pageApi: "API reference",
    pitch: "Choose tiles and a seed, preview a crossword table and copy the embed code.",
    name: "Kumimoji means arranged letters in Japanese.",
    nameLink: "About the name",
    foot: "The setup is in the link. The embed saves no play automatically.",
    toGallery: "The crossword tables",
    makerTable: "A crossword table",
    makerTableSays: "Build a crossword from English letters or Japanese kana.",
    copyLink: "Copy a link to this table",
    badSeed: "Choose a whole seed from 0 to 4294967295, or daily.",
    badDay: "Use a real UTC date written YYYY-MM-DD, today or off.",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pageDocs: "ドキュメント",
    pageApi: "API（英語）",
    pitch:
      "タイルとシードを選び、クロスワードのテーブルをプレビューで確認して、ページに埋め込むコードをコピーできます。",
    name: "「組み文字」は、文字を組み合わせることを表す言葉です。",
    nameLink: "名前について",
    foot: "設定はリンクに入ります。埋め込みがプレイを自動で保存することはありません。",
    toGallery: "クロスワードのテーブル",
    makerTable: "クロスワードのテーブル",
    makerTableSays: "英字や日本語のかなでクロスワードを作ります。",
    copyLink: "このテーブルへのリンクをコピー",
    badSeed: "シードは0〜4294967295の整数、またはdailyで指定してください。",
    badDay: "実在する日付をYYYY-MM-DD形式で入力するか、todayまたはoffを指定してください。UTCの日付を使います。",
  },
};
const row = (id, kind, en, ja, extra = {}) => ({
  id,
  kind,
  group: "table",
  names: {
    table: id,
    ...({
      language: "language",
      cloth: "cloth",
      hand: "hand",
      level: "level",
      length: "gameLength",
      diagonals: "diagonals",
      seed: "seed",
      lang: "locale",
      keep: "keep",
      controls: "controls",
    }[id]
      ? {
          mount: {
            language: "language",
            cloth: "cloth",
            hand: "hand",
            level: "level",
            length: "gameLength",
            diagonals: "diagonals",
            seed: "seed",
            lang: "locale",
            keep: "keep",
            controls: "controls",
          }[id],
        }
      : {}),
  },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } },
  ...extra,
});
const options = [
  row(
    "language",
    "choice",
    ["Tiles", "English letters or Japanese kana; separate from interface language."],
    ["タイルの文字", "英字または日本語のかなです。操作の言語とは別に選びます。"],
    {
      default: "english",
      choices: ["english", "japanese"],
      choiceLabels: { ja: { english: "英字", japanese: "日本語のかな" } },
    },
  ),
  row("hand", "choice", ["Opening hand", "3, 7 or 11 tiles."], ["最初の手札", "3枚、7枚、11枚から選びます。"], {
    default: "7",
    choices: Object.values(KUMIMOJI_HANDS).map(String),
  }),
  row(
    "level",
    "choice",
    ["Wild tiles", "Easy has the most wilds; hard has none."],
    ["ワイルドの数", "易しい設定が最多で、難しい設定ではワイルドを使いません。"],
    { default: "medium", choices: ["easy", "medium", "hard"] },
  ),
  row(
    "length",
    "choice",
    ["Bag length", "Short, medium or the full 144-tile set."],
    ["袋の長さ", "短い設定、中くらい、144枚すべてから選びます。"],
    {
      default: "short",
      choices: ["short", "medium", "full"],
      choiceLabels: { ja: { short: "短い", medium: "中くらい", full: "すべて" } },
    },
  ),
  row(
    "diagonals",
    "boolean",
    ["Diagonal words", "Judge diagonal runs of three or more too."],
    ["斜めの単語", "3文字以上の斜めの並びも判定します。"],
    { default: false },
  ),
  row(
    "seed",
    "text",
    ["Seed", "A whole number or the compatible daily alias."],
    ["シード", "整数、または従来の日替わり指定dailyです。"],
    { default: "1" },
  ),
  row(
    "daily",
    "text",
    ["Daily", "A UTC date, today or off; takes priority over seed."],
    ["日替わり", "UTCの日付、today、offです。シードより優先します。"],
  ),
  row(
    "keep",
    "boolean",
    ["Save and load buttons", "Opt in to manual file downloads/loading; nothing is saved automatically."],
    ["保存と読み込み", "手動でファイルを保存・読み込みできます。自動では保存しません。"],
    { default: false },
  ),
  row(
    "controls",
    "boolean",
    ["Play buttons", "Show native draw, trade and other play actions."],
    ["プレイのボタン", "引く、交換するなどの操作を表示します。"],
    { default: true },
  ),
  row("size", "choice", ["Display size", "Small, medium or large."], ["表示の大きさ", "小・中・大を選びます。"], {
    default: "medium",
    choices: ["small", "medium", "large"],
  }),
  row(
    "width",
    "number",
    ["Width", "Pixels, fitting a narrower parent."],
    ["幅", "ピクセルで指定します。狭い表示枠にも収まります。"],
    { range: { min: 200, max: 1000, step: 10 } },
  ),
  row("cloth", "choice", ["Cloth", "The colour of the felt."], ["テーブルの色", "フェルトの色です。"], {
    default: "green",
    choices: ["green", "blue", "red", "black", "wood"],
    choiceLabels: {
      en: { green: "Green", blue: "Blue", red: "Red", black: "Black", wood: "Wood" },
      ja: { green: "緑", blue: "青", red: "赤", black: "黒", wood: "木目" },
    },
  }),
  row(
    "theme",
    "choice",
    ["Theme", "Light, dark or the device's preference."],
    ["配色", "明るい配色・暗い配色、または端末の設定に合わせます。"],
    { default: "auto", choices: ["auto", "light", "dark"] },
  ),
  row(
    "lang",
    "choice",
    ["Interface language", "Controls and spoken table information."],
    ["操作の言語", "操作ボタンとテーブル情報の読み上げに使います。"],
    { choices: ["en", "ja", "fr"] },
  ),
  row(
    "label",
    "text",
    ["Spoken label", "An optional screen-reader label."],
    ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。"],
  ),
];
const leftOut = {
  "mount.saved": "Private saved progress belongs to trusted host options.",
  "mount.strings": "Host word overrides belong to options.",
  "mount.theme": "Custom CSS-variable palettes belong to options; the attribute selects auto/light/dark.",
};
for (const name of ["onChange", "onFinish", "onError"])
  leftOut[`mount.${name}`] = "Host callbacks belong to options; native events carry the same meaning.";
function problem(settings) {
  try {
    embedDay(settings.daily);
  } catch {
    return "badDay";
  }
  const seed = settings.seed ?? "1";
  return seed === "daily" || (/^\d+$/.test(String(seed)) && Number(seed) <= 4294967295) ? null : "badSeed";
}
let mounted;
const page = globalThis.familyLanguage({
  id: "kumimoji",
  words,
  onChange: () => {
    docsLink();
    mounted?.draw();
  },
});
const heights = {};
const key = (settings) => JSON.stringify(settings);
const builder = familyEmbedBuilder({
  id: "kumimoji",
  packageName: "@johnmorrisdotca/kumimoji",
  major: KUMIMOJI_VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/kumimoji/",
  title: "Kumimoji · crossword table",
  titleJa: "組文字のテーブルの埋め込み",
  options,
  leftOut,
  groups: { table: { en: "The crossword table", ja: "テーブルの設定" } },
  makers: {
    table: {
      names: "table",
      element: "table",
      tag: "kumimoji-table",
      embed: "embed/",
      required: ["language", "hand", "seed", "keep", "size"],
      description: "makerTableSays",
      formats: ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"],
      width: 640,
      height: (settings) => Math.max(heights[key(settings)] ?? 0, 1600),
    },
  },
  code: ({ maker, format, settings }) => {
    if (problem(settings) !== null) return null;
    if ((format === "iframe" || format === "url") && settings.lang === undefined)
      return builder.codeFor(maker, format, options, { ...settings, lang: page.lang });
    return undefined;
  },
});
builder.validateCoverage({ table: KumimojiTable.observedAttributes, mount: KUMIMOJI_EMBED_OPTION_KEYS });
mounted = builder.mount({
  words,
  language: () => page,
  initial: { table: { language: "english", hand: "7", seed: "1", keep: false, size: "medium", lang: page.lang } },
  renderPreview: ({ stage, attrs, settings, note, say }) => {
    if (problem(settings) !== null) {
      note.textContent = say(problem(settings));
      return { destroy() { /* No preview was mounted. */ } };
    }
    const table = globalThis.document.createElement("kumimoji-table");
    for (const [name, value] of attrs) table.setAttribute(name, value);
    const measure = () => {
      heights[key(settings)] = Math.ceil(table.getBoundingClientRect().height) + 250;
      mounted?.refreshCode();
    };
    table.addEventListener("kumimoji-load", measure);
    stage.append(table);
    const observer = new globalThis.ResizeObserver(measure);
    observer.observe(table);
    return {
      destroy() {
        observer.disconnect();
        table.remove();
      },
    };
  },
});

function docsLink() {
  document
    .querySelector('[data-say="pageDocs"]')
    ?.setAttribute("href", page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink();
