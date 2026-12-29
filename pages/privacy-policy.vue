<script setup lang="ts">
import source from '~/legal/privacy-policy.md?raw'

useSeoMeta({
  title: 'Privacy Policy',
  description: 'How the Water Tracker Hydration app handles your data.',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <LegalPage :source="source" />
</template>
