import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

// <div id="table" style="max-width: 480px"></div>
mountKumimoji(document.getElementById("table")!, { language: "english", hand: 7, level: "medium", keep: false });
