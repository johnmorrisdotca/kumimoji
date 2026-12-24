import { deal, generateKumimoji } from "@johnmorrisdotca/kumimoji";
import { loadTileWordsFromModule } from "@johnmorrisdotca/kumimoji/words";

await loadTileWordsFromModule("english");
const dealt = generateKumimoji(3, "hard", 44);
const play = deal(dealt.givens, dealt.size);
console.log(dealt.seed);
console.log(play.hand.length);

// @ts-expect-error a seed is a number, not a word
const wrong: number = "two";
console.log(typeof wrong);
