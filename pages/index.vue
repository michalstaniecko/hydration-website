<script setup lang="ts">
const title = 'Water Tracker Hydration: drink in step with your day'
const description = 'A free water tracker for iPhone and Android. One ring shows how much you have drunk and how much is due by now. Reminders, a home screen widget and clear statistics.'

useHead({ title, titleTemplate: null })
useSeoMeta({
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://hydration.ihumbak.website/og.png',
  ogImageWidth: 1024,
  ogImageHeight: 500,
  ogImageAlt: 'Water Tracker app showing 500 of 2000 ml on the water ring',
  twitterCard: 'summary_large_image',
  appleItunesApp: { appId: '6744620184' },
})

const features = [
  {
    title: 'Log a glass from your home screen',
    text: 'The widget shows today\'s progress and adds a glass with one tap.',
    src: '/screens/widget.webp',
    alt: 'Home screen with two widgets showing 1500 ml of 2000 ml',
  },
  {
    title: 'See your week or month',
    text: 'A chart with your average, the share of days you met your goal and your current streak.',
    src: '/screens/statistics.webp',
    alt: 'Statistics screen with a weekly water intake chart',
  },
  {
    title: 'Get reminders that know when to stop',
    text: 'Every 1, 2 or 3 hours, only in your activity hours. After three without a drink, the app goes quiet.',
    src: '/screens/reminders.webp',
    alt: 'Settings screen with activity hours and reminders',
  },
]
</script>

<template>
  <div class="overflow-x-clip text-lg leading-relaxed text-slate-700">
    <header class="bg-water-600 px-5 text-white sm:px-8">
      <div class="mx-auto max-w-6xl">
        <div class="flex items-center gap-3 py-5 font-bold">
          <img src="/icon-160.webp" alt="" width="44" height="44" class="size-11 rounded-xl">
          Water Tracker Hydration
        </div>
        <div class="grid items-end gap-x-12 gap-y-12 pt-8 md:grid-cols-[1.15fr_1fr] md:pt-4">
          <div class="md:self-center md:pb-16">
            <h1 class="max-w-[11ch] text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Drink in step with your day</h1>
            <p class="mb-8 mt-5 max-w-[34ch] text-xl leading-snug">
              Set a daily goal and log each drink with one tap. One ring shows how much you have drunk and how much is due by now.
            </p>
            <StoreBadges />
            <p class="mt-4 text-base">Free, with ads. No account needed.</p>
          </div>
          <div class="mx-auto h-[440px] w-[300px] sm:h-[520px] sm:w-[340px] md:h-[600px] md:w-full md:max-w-[370px]">
            <PhoneFrame src="/screens/today.webp" alt="Today screen: 500 of 2000 ml drunk, 360 ml to catch up" eager class="hero-phone" />
          </div>
        </div>
      </div>
    </header>

    <main>
      <section class="relative bg-white px-5 py-16 sm:px-8 md:py-24">
        <div class="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <h2 class="text-balance text-4xl font-extrabold leading-tight tracking-tight text-slate-900">Move the clock and watch the ring</h2>
            <p class="mt-4 max-w-[46ch]">
              The app spreads your goal over the hours you are active. Blue is what you have drunk. When at least a glass is due, the missing part turns amber.
            </p>
            <p class="mt-4 max-w-[46ch]">
              If you are on track, it tells you when the next glass is due. When your day is over, it won't push you to catch up at night.
            </p>
            <p class="mt-4 text-base text-slate-600">In this example the goal is 2000 ml and the day runs from 8:00 to 22:00. You choose your own in the app.</p>
          </div>
          <PaceDemo />
        </div>
      </section>

      <section class="bg-water-900 px-5 pt-16 text-water-100 sm:px-8 md:pt-24">
        <h2 class="sr-only">Features</h2>
        <div class="mx-auto grid max-w-6xl gap-x-10 gap-y-16 md:grid-cols-3">
          <div v-for="feature in features" :key="feature.src" class="flex flex-col">
            <h3 class="text-balance text-2xl font-bold leading-tight text-white">{{ feature.title }}</h3>
            <p class="mb-8 mt-3">{{ feature.text }}</p>
            <div class="mx-auto mt-auto h-[380px] w-full max-w-[300px] overflow-hidden">
              <PhoneFrame :src="feature.src" :alt="feature.alt" />
            </div>
          </div>
        </div>
      </section>

      <section class="bg-water-100 px-5 py-16 sm:px-8 md:py-24">
        <div class="mx-auto grid max-w-6xl gap-x-16 gap-y-12 md:grid-cols-2">
          <div>
            <h2 class="text-balance text-4xl font-extrabold leading-tight tracking-tight text-water-950">Your water history is stored on your phone</h2>
            <p class="mt-4 max-w-[52ch]">
              We have no accounts and no servers that store your history. You can export it to a backup file and import it on a new phone.
            </p>
            <p class="mt-4 max-w-[52ch]">
              The app is free because it shows ads from Google AdMob. It also uses Google Firebase for usage statistics and crash reports. These services process technical data, such as device identifiers.
            </p>
            <NuxtLink to="/privacy-policy" class="mt-3 inline-block py-2 font-bold text-water-700 underline underline-offset-4 hover:text-water-900">Read the Privacy Policy</NuxtLink>
          </div>
          <dl class="grid content-start gap-6 text-water-950">
            <div>
              <dt class="text-xl font-bold">Your own amounts</dt>
              <dd class="text-slate-700">Set your daily goal, glass size and quick buttons for a bottle, a can or anything else.</dd>
            </div>
            <div>
              <dt class="text-xl font-bold">Light and dark</dt>
              <dd class="text-slate-700">Pick a theme or let the app follow your phone.</dd>
            </div>
            <div>
              <dt class="text-xl font-bold">12 languages</dt>
              <dd class="text-slate-700">Croatian, Czech, English, French, German, Indonesian, Italian, Japanese, Polish, Portuguese, Spanish and Ukrainian.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section class="bg-water-600 px-5 py-14 text-white sm:px-8">
        <div class="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 class="text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Start with the next glass</h2>
          <StoreBadges />
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
/* The phone is cut off by the bottom edge of the blue field. */
.hero-phone {
  height: 100%;
}
</style>
