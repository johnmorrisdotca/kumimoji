---
title: React、Vue、Svelte、Angular
section: how-to
order: 23
description: React、Vue、Svelte、Angular のコンポーネントに、遊べるテーブルを置きます。
---

どのコンポーネントも、ページに表示されたときにテーブルを作り、取り除かれるときに片付けます。React には専用のコンポーネントがあり、ほかはテーブルをマウントする関数を呼びます。

## React

```tsx
import { KumimojiTable } from "@johnmorrisdotca/kumimoji/react";

export function Table() {
  return <KumimojiTable language="english" hand={7} level="medium" keep={false} style={{ maxWidth: 480 }} />;
}
```

```tsx
import { createRoot } from "react-dom/client";
import { Table } from "./table";

createRoot(document.getElementById("app")!).render(<Table />);
```

## Vue

```vue
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

const box = ref<HTMLElement>();
let table: ReturnType<typeof mountKumimoji> | undefined;
onMounted(() => {
  table = mountKumimoji(box.value!, { language: "english", hand: 7, level: "medium", keep: false });
});
onBeforeUnmount(() => table?.destroy());
</script>

<template>
  <div ref="box" style="max-width: 480px"></div>
</template>
```

```ts no-check
import { createApp } from "vue";
import Table from "./Table.vue";

createApp(Table).mount("#app");
```

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue()] };
```

## Svelte

```svelte
<script lang="ts">
  import { onMount } from "svelte";
  import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

  let box: HTMLElement;
  onMount(() => {
    const table = mountKumimoji(box, { language: "english", hand: 7, level: "medium", keep: false });
    return () => table.destroy();
  });
</script>

<div bind:this={box} style="max-width: 480px"></div>
```

```ts no-check
import { mount } from "svelte";
import Table from "./Table.svelte";

mount(Table, { target: document.getElementById("app")! });
```

## Angular

```ts no-check
import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { mountKumimoji } from "@johnmorrisdotca/kumimoji/ui";

@Component({
  selector: "app-table",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class TableComponent implements OnDestroy {
  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;
  private table?: ReturnType<typeof mountKumimoji>;
  constructor() {
    afterNextRender(() => {
      this.table = mountKumimoji(this.box.nativeElement, { language: "english", hand: 7, level: "medium", keep: false });
    });
  }
  ngOnDestroy() {
    this.table?.destroy();
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { TableComponent } from "./table.component";

void bootstrapApplication(TableComponent, { providers: [provideZonelessChangeDetection()] });
```
