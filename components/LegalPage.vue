<script setup lang="ts">
import markdownit from 'markdown-it'

const props = defineProps<{ source: string }>()

const html = markdownit().render(props.source)
</script>

<template>
  <div class="text-slate-700">
    <header class="bg-water-600 text-white">
      <div class="mx-auto flex max-w-3xl items-center px-5 py-4 sm:px-8">
        <NuxtLink to="/" class="flex items-center gap-3 rounded-xl font-bold hover:underline hover:underline-offset-4">
          <img src="/icon-160.webp" alt="" width="44" height="44" class="size-11 rounded-xl">
          Water Tracker Hydration
        </NuxtLink>
      </div>
    </header>
    <main class="mx-auto max-w-3xl px-5 py-10 sm:px-8 md:py-14">
      <!-- eslint-disable-next-line vue/no-v-html -- our own Markdown from /legal -->
      <article class="legal prose prose-lg prose-slate max-w-none prose-headings:tracking-tight prose-h1:text-4xl prose-h1:font-extrabold prose-a:text-water-700" v-html="html" />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.legal {
  overflow-wrap: anywhere;
}
</style>
