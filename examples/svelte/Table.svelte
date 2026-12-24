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
