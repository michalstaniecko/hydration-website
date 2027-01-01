<script setup lang="ts">
defineProps<{ src: string, alt: string, eager?: boolean }>()
</script>

<template>
  <div class="phone">
    <div class="glass">
      <img
        :src="src"
        :alt="alt"
        width="720"
        height="1542"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
      >
    </div>
  </div>
</template>

<style scoped>
.phone {
  width: 100%;
  padding: 2.6%;
  border-radius: 15.5% / 7.4%;
  background: #0b0f17;
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.2),
    0 28px 56px -16px rgb(6 25 64 / 0.55);
}
/* The screenshots end in the middle of the home indicator: cut it off. */
.glass {
  overflow: clip;
  aspect-ratio: 720 / 1534;
  border-radius: 13.5% / 6.3%;
}
.glass img {
  display: block;
  width: 100%;
  height: auto;
}
</style>
