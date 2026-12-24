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
