/**
 * JAPANESE KUMIMOJI'S TILES ARE THE 45 BASE KANA, and every other kana is one
 * of them played another way.
 *
 * - A voiced or half-voiced kana is its base: が is か, ば and ぱ are は.
 * - A small kana is its large one: ゃ is や, っ is つ.
 * - を is お, which it sounds like; ゐ and ゑ, which no modern word uses, are い and え.
 *
 * So a line of tiles is a word when it spells one read that way, the rule
 * Japanese crosswords have always kept for small kana, and nobody chooses a
 * form: は then ん is はん, ばん and ぱん at once. The word list is stored
 * already read this way (`scripts/word-lists-ja.mjs` folds it with the same
 * table), so checking a line is one lookup.
 *
 * @example
 * ```ts
 * import { BASE_KANA } from "@johnmorrisdotca/kumimoji";
 * console.log(BASE_KANA);
 * ```
 */
export const BASE_KANA = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわん";

const SMALL_AND_OLD: Readonly<Record<string, string>> = {
  ぁ: "あ",
  ぃ: "い",
  ぅ: "う",
  ぇ: "え",
  ぉ: "お",
  っ: "つ",
  ゃ: "や",
  ゅ: "ゆ",
  ょ: "よ",
  ゎ: "わ",
  ゕ: "か",
  ゖ: "け",
  を: "お",
  ゐ: "い",
  ゑ: "え",
};

/** The tile a kana is played with, or null for anything that is not hiragana (ー, katakana, a letter).
 *
 * @param kana - The hiragana reading to map to a base tile.
 * @returns The tile a kana is played with, or null for anything that is not hiragana (ー, katakana, a letter).
 * @example
 * ```ts
 * import { tileKana } from "@johnmorrisdotca/kumimoji";
 *
 * console.log(tileKana("が"));
 * ```
 */
export function tileKana(kana: string): string | null {
  const bare = kana.normalize("NFD").replace(/[゙゚]/gu, "").normalize("NFC");
  const base = SMALL_AND_OLD[bare] ?? bare;
  return base.length === 1 && BASE_KANA.includes(base) ? base : null;
}

/**
 * A TILE SHOWS ITS COMMON FORMS IN ITS CORNER. The ゆ tile shows ゅ there so
 * players can see it plays both ways. The rules still allow rare forms
 * such as ぁ, ゎ and ゔ.
 *
 * @example
 * ```ts
 * import { CORNER_FORMS } from "@johnmorrisdotca/kumimoji";
 * console.log(CORNER_FORMS);
 * ```
 */
export const CORNER_FORMS: Readonly<Record<string, string>> = {
  か: "が",
  き: "ぎ",
  く: "ぐ",
  け: "げ",
  こ: "ご",
  さ: "ざ",
  し: "じ",
  す: "ず",
  せ: "ぜ",
  そ: "ぞ",
  た: "だ",
  ち: "ぢ",
  つ: "っづ",
  て: "で",
  と: "ど",
  は: "ばぱ",
  ひ: "びぴ",
  ふ: "ぶぷ",
  へ: "べぺ",
  ほ: "ぼぽ",
  や: "ゃ",
  ゆ: "ゅ",
  よ: "ょ",
  お: "を",
};
