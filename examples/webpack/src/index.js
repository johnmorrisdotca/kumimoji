import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountKumimoji(box, { language: "english", hand: 7, level: "medium", keep: false });
