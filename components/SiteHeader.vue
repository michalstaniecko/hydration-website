<script setup lang="ts">
// On a phone the button opens the right store. Elsewhere it goes to the download section.
const downloadUrl = ref('#download')

onMounted(() => {
  if (/android/i.test(navigator.userAgent)) downloadUrl.value = GOOGLE_PLAY_URL
  else if (/iphone|ipad|ipod/i.test(navigator.userAgent)) downloadUrl.value = APP_STORE_URL
})
</script>

<template>
  <header class="sticky top-0 z-20 h-16 bg-water-600 px-5 text-white sm:px-8">
    <div class="mx-auto flex h-full max-w-6xl items-center justify-between gap-4">
      <div class="flex items-center gap-3 font-bold leading-tight">
        <img src="/icon-160.webp" alt="" width="40" height="40" class="size-10 rounded-xl">
        <span>Water Tracker <span class="max-[379px]:hidden">Hydration</span></span>
      </div>
      <a :href="downloadUrl" class="flex min-h-11 shrink-0 items-center rounded-full bg-white px-5 font-bold text-water-700 hover:bg-water-100">Get the app</a>
    </div>
  </header>
</template>
