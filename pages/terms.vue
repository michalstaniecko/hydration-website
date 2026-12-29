<script setup lang="ts">
import source from '~/legal/terms.md?raw'

useSeoMeta({
  title: 'Terms of Service',
  description: 'Terms of Service of the Water Tracker Hydration app.',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <LegalPage :source="source" />
</template>
