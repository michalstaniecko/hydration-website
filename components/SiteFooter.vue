<template>
  <footer class="bg-water-950 px-5 py-10 text-water-100 sm:px-8">
    <div class="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <p>
        Made by
        <a href="https://ihumbak.website/" class="underline underline-offset-4 hover:text-white">iHumbak.website Michal Staniecko</a>
      </p>
      <nav aria-label="Footer" class="flex flex-wrap gap-x-6 gap-y-1">
        <NuxtLink to="/privacy-policy" class="py-2 hover:text-white hover:underline hover:underline-offset-4">Privacy Policy</NuxtLink>
        <NuxtLink to="/terms" class="py-2 hover:text-white hover:underline hover:underline-offset-4">Terms of Service</NuxtLink>
        <a :href="`mailto:${CONTACT_EMAIL}`" class="py-2 hover:text-white hover:underline hover:underline-offset-4">{{ CONTACT_EMAIL }}</a>
      </nav>
    </div>
  </footer>
</template>
