<script setup lang="ts">
defineProps<{ src: string, alt: string, eager?: boolean }>()
</script>

<!-- The screenshots end just above the bottom edge of the screen, so the frame
     has no bottom edge either: place it where the parent cuts it off. -->
<template>
  <div class="overflow-hidden rounded-t-[3.1rem] bg-[#0b0f17] px-2.5 pt-2.5 shadow-2xl shadow-water-950/40">
    <img
      :src="src"
      :alt="alt"
      width="720"
      height="1542"
      :loading="eager ? 'eager' : 'lazy'"
      class="block h-auto w-full rounded-t-[2.5rem]"
    >
  </div>
</template>
