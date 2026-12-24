// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the tiles, the hand, the wilds and the code.
// The panel starts from the game set up on the page and follows it, named in <html data-chosen>.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { embedAddress, snippet, USUAL } from "./snippets.js";

const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose the tiles, then take the code for your page.",
    english: "English",
    japanese: "Kana",
    hand: "Hand",
    wilds: "Wilds",
    size: "Size",
    credit: "Kumimoji. Word lists: SCOWL, and JMdict (EDRDG, CC BY-SA 4.0).",
  },
  ja: {
    title: "自分のページに入れる",
    text: "タイルを選ぶと、ページ用のコードをコピーできます。",
    english: "英語",
    japanese: "かな",
    hand: "手札",
    wilds: "ワイルド",
    size: "大きさ",
    credit: "Kumimoji。単語リストは SCOWL と JMdict（EDRDG、CC BY-SA 4.0）によるものです。",
  },
};

const panel = document.getElementById("embed-panel");
const rows = ["hand", "level", "size"].map((name) => [name, document.getElementById(`embed-${name}`)]);
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const choices = { language: USUAL.language, hand: USUAL.hand, level: USUAL.level, size: USUAL.size };
let followed = null;

const now = () => ({ ...choices, lang: lang() });

/** The picture the code makes: the table itself, ready to play. */
function preview() {
  const at = now();
  const table = document.createElement("kumimoji-table");
  for (const name of ["language", "hand", "level", "lang"]) table.setAttribute(name, String(at[name]));
  table.setAttribute("keep", "false");
  table.style.cssText = `display: block; width: 100%; max-width: ${at.size}px`;
  return table;
}

function refresh() {
  const at = now();
  const words = WORDS[at.lang];
  document.getElementById("put-title").textContent = words.title;
  document.getElementById("put-text").textContent = words.text;
  document.getElementById("embed-hand-label").textContent = words.hand;
  document.getElementById("embed-level-label").textContent = words.wilds;
  document.getElementById("embed-size-label").textContent = words.size;
  for (const [name, row] of rows)
    for (const button of row.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.value === String(at[name])));
      // The wilds are named by the page's own words for them.
      if (name === "level") button.textContent = document.querySelector(`[data-set="level=${button.dataset.value}"]`).textContent;
    }
  panel.setAttribute("lang", at.lang);
  panel.setAttribute("size", String(at.size));
  panel.items = ["english", "japanese"].map((id) => ({
    id,
    label: words[id],
    words: `${WORDS.en[id]} ${WORDS.ja[id]}`,
  }));
  panel.value = at.language;
  panel.openHref = embedAddress(at, "");
  panel.update();
}

/** The page's set-up, taken up when it changes. */
function follow() {
  const said = document.documentElement.dataset.chosen;
  if (said === undefined || said === followed) return;
  followed = said;
  const [language, hand, level] = said.split(":");
  choices.language = language;
  choices.hand = Number(hand);
  choices.level = level;
}

panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason !== "pick") return;
  choices.language = detail.value;
  refresh();
});
for (const [name, row] of rows)
  for (const button of row.querySelectorAll("button"))
    button.addEventListener("click", () => {
      choices[name] = name === "level" ? button.dataset.value : Number(button.dataset.value);
      refresh();
    });
panel.generate = ({ kind, size, preview: picture }) => snippet(kind, { ...now(), size }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () => WORDS[lang()].credit;
new MutationObserver(() => {
  follow();
  refresh();
}).observe(document.documentElement, { attributeFilter: ["lang", "data-chosen"] });
follow();
refresh();
