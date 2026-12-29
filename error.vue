<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)
useHead({ title: isNotFound.value ? 'Page not found' : 'Something went wrong' })
</script>

<template>
  <main class="flex min-h-screen flex-col items-start justify-center gap-5 bg-water-600 px-8 text-lg text-white sm:px-16">
    <h1 class="text-5xl font-extrabold tracking-tight">{{ isNotFound ? 'Page not found' : 'Something went wrong' }}</h1>
    <p>{{ isNotFound ? 'There is nothing at this address.' : 'Please try again in a moment.' }}</p>
    <a href="/" class="rounded-xl bg-white px-6 py-3 font-bold text-water-700 hover:bg-water-50">Go to the home page</a>
  </main>
</template>
