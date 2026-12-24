// The code of "Put it in your page", one text for each way a page is made. The files in examples/ hold the same
// text at the usual choices.
const PACKAGE = "@johnmorrisdotca/kumimoji";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kumimoji@1/dist/";
const SITE = "https://johnmorrisdotca.github.io/kumimoji/";

/** The choices a reader starts from. */
export const USUAL = { language: "english", hand: 7, level: "medium", size: 480, lang: "en" };

/** The height a frame of this width needs for the whole table. */
export const frameHeight = (size) => (size < 420 ? 900 : 780);

/** The embed page's address for the choice; `base` is empty for the page's own copy. */
export function embedAddress({ language, hand, level, size, lang }, base = SITE) {
  return `${base}embed/?language=${language}&hand=${hand}&level=${level}&width=${size}&lang=${lang}&keep=false`;
}

/**
 * The code for one way a page is made: `html`, `module`, `react`, `vue`, `svelte`, `angular` or `iframe`.
 * `base` is where the embed page is, for the iframe.
 */
export function snippet(kind, choice, base = SITE) {
  const { language, hand, level, size } = choice;
  const options = `{ language: "${language}", hand: ${hand}, level: "${level}", keep: false }`;
  const imported = `import { mountKumimoji } from "${PACKAGE}/ui";`;
  const style = `max-width: ${size}px`;

  if (kind === "html")
    return `<script type="module" src="${CDN}element-define.js"></script>\n<kumimoji-table language="${language}" hand="${hand}" level="${level}" width="${size}" keep="false"></kumimoji-table>`;
  if (kind === "module")
    return `${imported}\n\n// <div id="table" style="${style}"></div>\nmountKumimoji(document.getElementById("table")!, ${options});`;
  if (kind === "react")
    return `import { KumimojiTable } from "${PACKAGE}/react";\n\nexport function Table() {\n  return <KumimojiTable language="${language}" hand={${hand}} level="${level}" keep={false} style={{ maxWidth: ${size} }} />;\n}`;
  if (kind === "vue")
    return `<script setup lang="ts">\nimport { onBeforeUnmount, onMounted, ref } from "vue";\n${imported}\n\nconst box = ref<HTMLElement>();\nlet table: ReturnType<typeof mountKumimoji> | undefined;\nonMounted(() => {\n  table = mountKumimoji(box.value!, ${options});\n});\nonBeforeUnmount(() => table?.destroy());\n</script>\n\n<template>\n  <div ref="box" style="${style}"></div>\n</template>`;
  if (kind === "svelte")
    return `<script lang="ts">\n  import { onMount } from "svelte";\n  ${imported}\n\n  let box: HTMLElement;\n  onMount(() => {\n    const table = mountKumimoji(box, ${options});\n    return () => table.destroy();\n  });\n</script>\n\n<div bind:this={box} style="${style}"></div>`;
  if (kind === "angular")
    return `import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";\n${imported}\n\n@Component({\n  selector: "app-table",\n  template: \`<div #box style="${style}"></div>\`,\n})\nexport class TableComponent implements OnDestroy {\n  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;\n  private table?: ReturnType<typeof mountKumimoji>;\n  constructor() {\n    afterNextRender(() => {\n      this.table = mountKumimoji(this.box.nativeElement, ${options});\n    });\n  }\n  ngOnDestroy() {\n    this.table?.destroy();\n  }\n}`;
  const src = embedAddress(choice, base).replaceAll("&", "&amp;");
  return `<iframe\n  src="${src}"\n  title="Kumimoji"\n  width="${size}"\n  height="${frameHeight(size)}"\n  loading="lazy"\n  style="border: 0; max-width: 100%"\n></iframe>`;
}
