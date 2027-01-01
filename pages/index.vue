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

// "Water" in the languages of the app
const waterWords = ['Water', 'Woda', 'Agua', 'Eau', 'Wasser', '水', 'Acqua', 'Água', 'Вода', 'Voda', 'Air']
</script>

<template>
  <div class="overflow-x-clip text-lg leading-relaxed text-slate-700">
    <SiteHeader />

    <main>
      <section class="hero px-5 text-white sm:px-8">
        <div class="mx-auto grid max-w-6xl items-center gap-x-10 md:grid-cols-[1fr_1.1fr]">
          <div class="pb-10 pt-10 md:pb-16">
            <h1 class="max-w-[11ch] text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Drink in step with your day</h1>
            <p class="mb-8 mt-5 max-w-[34ch] text-xl leading-snug">
              Set a daily goal and log each drink with one tap. One ring shows how much you have drunk and how much is due by now.
            </p>
            <StoreBadges />
            <p class="mt-4 text-base">Free, with ads. No account needed.</p>
          </div>
          <div class="hero-phones">
            <svg class="hero-ring" viewBox="0 0 200 200" aria-hidden="true">
              <g fill="none" stroke-width="20" stroke-linecap="round">
                <circle cx="100" cy="100" r="88" stroke="#fff" stroke-opacity="0.16" />
                <circle cx="100" cy="100" r="88" stroke="#70dfe0" stroke-dasharray="400 553" transform="rotate(-160 100 100)" />
              </g>
            </svg>
            <div class="side start"><PhoneFrame src="/app-screens/statistics.webp" alt="Statistics screen with a weekly water intake chart" eager /></div>
            <div class="side end"><PhoneFrame src="/app-screens/widget.webp" alt="Home screen with the water widgets" eager /></div>
            <div class="front"><PhoneFrame src="/app-screens/today.webp" alt="Today screen: 500 of 2000 ml drunk, 360 ml to catch up" eager /></div>
          </div>
        </div>
      </section>

      <FeatureTour />

      <section class="bg-white px-5 py-16 sm:px-8 md:py-28">
        <div class="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <h2 class="text-balance text-4xl font-extrabold leading-tight tracking-tight text-water-950 sm:text-5xl">Move the clock and watch the ring</h2>
            <p class="mt-5 max-w-[46ch]">
              The app spreads your goal over the hours you are active. Blue is what you have drunk. When at least a glass is due, the missing part turns amber.
            </p>
            <p class="mt-4 max-w-[46ch]">
              If you are on track, it tells you when the next glass is due. When your day is over, it won't push you to catch up at night.
            </p>
            <p class="mt-4 max-w-[46ch] text-base text-slate-600">In this example the goal is 2000 ml and the day runs from 8:00 to 22:00. You choose your own in the app.</p>
          </div>
          <div class="rise rounded-[2rem] bg-water-50 p-5 sm:p-8">
            <PaceDemo />
          </div>
        </div>
      </section>

      <section class="bg-white px-5 pb-16 sm:px-8 md:pb-28">
        <div class="mx-auto max-w-6xl">
          <h2 class="mb-8 text-balance text-4xl font-extrabold leading-tight tracking-tight text-water-950 sm:text-5xl">Made to fit you</h2>
          <ul class="grid gap-5 md:grid-cols-5">
            <li class="rise card bg-water-900 text-water-100 md:col-span-3">
              <div>
                <h3 class="text-white">Your water history is stored on your phone</h3>
                <p>We have no accounts and no servers that store your history. You can export it to a backup file and import it on a new phone.</p>
              </div>
              <p class="text-base">
                The app is free because it shows ads from Google AdMob. It also uses Google Firebase for usage statistics and crash reports. These services process technical data, such as device identifiers.
                <NuxtLink to="/privacy-policy" class="inline-block py-2 font-bold text-white underline underline-offset-4 hover:text-water-200">Read the Privacy Policy</NuxtLink>
              </p>
            </li>
            <li class="rise card bg-[#a8ede2] text-water-950 md:col-span-2">
              <div>
                <h3>Your own amounts</h3>
                <p>Set your daily goal, glass size and quick buttons for a bottle, a can or anything else.</p>
              </div>
              <div class="glasses" aria-hidden="true">
                <span v-for="(amount, index) in [250, 330, 500]" :key="amount" :style="{ height: `${84 + index * 34}px` }"><b>{{ amount }}</b></span>
              </div>
            </li>
            <li class="rise card bg-water-100 text-water-950 md:col-span-5">
              <div>
                <h3>12 languages</h3>
                <p>Croatian, Czech, English, French, German, Indonesian, Italian, Japanese, Polish, Portuguese, Spanish and Ukrainian.</p>
              </div>
              <div class="flex flex-wrap gap-x-7 gap-y-1 text-4xl font-extrabold leading-tight tracking-tight text-water-600 sm:text-5xl" aria-hidden="true">
                <span v-for="word in waterWords" :key="word">{{ word }}</span>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section id="download" class="download scroll-mt-16 px-5 text-white sm:px-8">
        <div class="mx-auto grid max-w-6xl items-center gap-x-12 gap-y-10 pt-16 md:grid-cols-[1.3fr_1fr] md:pt-0">
          <div class="md:py-24">
            <h2 class="text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">Start with the next glass</h2>
            <p class="mb-8 mt-5 max-w-[36ch] text-xl leading-snug">Free for iPhone and Android. Set your daily goal and log your first drink.</p>
            <StoreBadges />
            <div class="mt-8 hidden items-center gap-4 md:flex">
              <img src="/qr.svg" alt="QR code with the address of this page" width="112" height="112" loading="lazy" class="size-28 rounded-2xl">
              <p class="max-w-[22ch] text-base">On a computer? Scan the code to open this page on your phone.</p>
            </div>
          </div>
          <div class="download-phone">
            <PhoneFrame src="/app-screens/goal.webp" alt="Today screen with a full green ring: today's goal reached" />
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.hero {
  overflow: clip;
  background: linear-gradient(#1868d8, #1352b0);
}
.hero-phones {
  position: relative;
  display: grid;
  justify-items: center;
  width: min(100%, 560px);
  margin: 0 auto -110px;
}
.hero-phones > div {
  grid-area: 1 / 1;
  position: relative;
}
.hero-ring {
  position: absolute;
  top: -4%;
  left: 6%;
  width: 88%;
}
.front {
  width: 48%;
}
.side {
  width: 40%;
  margin-top: 88px;
}
.start {
  justify-self: start;
}
.end {
  justify-self: end;
}

.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  min-height: 300px;
  padding: 32px;
  overflow: clip;
  border-radius: 28px;
}
.card h3 {
  margin-bottom: 10px;
  max-width: 20ch;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.card p {
  max-width: 54ch;
}
.glasses {
  display: flex;
  align-items: end;
  gap: 14px;
}
.glasses span {
  display: grid;
  flex: 1;
  max-width: 92px;
  place-items: center;
  border: 4px solid #061940;
  border-top: 0;
  border-radius: 6px 6px 20px 20px;
  background: linear-gradient(transparent 22%, #2680eb 22%);
  color: #fff;
  font-size: 20px;
}
.glasses b {
  padding-top: 18%;
}

.download {
  overflow: clip;
  background: #1868d8;
}
.download-phone {
  align-self: end;
  width: min(68%, 320px);
  height: 520px;
  margin-inline: auto;
}

@media (max-width: 767px) {
  .hero-phones {
    margin-bottom: -60px;
  }
  .side {
    margin-top: 56px;
  }
  .card {
    min-height: 0;
    padding: 28px 24px;
  }
  .download-phone {
    height: 340px;
  }
}

@supports (animation-timeline: view()) and (animation-range: entry 0% exit 100%) {
  @media (prefers-reduced-motion: no-preference) {
    .rise,
    .hero-ring,
    .side,
    .download-phone {
      animation-duration: auto;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: view();
    }
    .rise {
      animation-name: rise;
      animation-timing-function: ease-out;
      animation-range: entry 0% entry 90%;
    }
    .download-phone {
      animation-name: surface;
      animation-range: entry 0% cover 50%;
    }
    /* The parts of the hero leave at their own speed. */
    .hero {
      view-timeline: --hero block;
    }
    .hero-ring,
    .side {
      animation-timeline: --hero;
      animation-range: exit 0% exit 100%;
    }
    .hero-ring {
      animation-name: sink;
    }
    .start {
      animation-name: spread-start;
    }
    .end {
      animation-name: spread-end;
    }
  }
}
@keyframes rise {
  from { transform: translateY(70px) scale(0.94); }
  to { transform: none; }
}
@keyframes surface {
  from { translate: 0 45%; }
  to { translate: 0 0; }
}
@keyframes sink {
  to { transform: translateY(160px) rotate(60deg); }
}
@keyframes spread-start {
  to { transform: translate(-6%, 110px) rotate(-7deg); }
}
@keyframes spread-end {
  to { transform: translate(6%, 60px) rotate(7deg); }
}
</style>
