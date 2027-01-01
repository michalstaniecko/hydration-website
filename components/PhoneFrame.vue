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
        height="1561"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
      >
      <div class="island" />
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
.glass {
  position: relative;
  overflow: clip;
  border-radius: 13.5% / 6.2%;
}
.glass img {
  display: block;
  width: 100%;
  height: auto;
}
/* The camera cut-out belongs to the phone, so it stays still while the screens change. */
.island {
  position: absolute;
  top: 1.3%;
  left: 50%;
  width: 31.5%;
  height: 4.2%;
  border-radius: 999px;
  background: #000;
  translate: -50% 0;
}
</style>
