<script setup lang="ts">
const RADIUS = 88
const LENGTH = 2 * Math.PI * RADIUS

const now = ref(12 * 60 + 30)
const intake = ref(500)

const pace = computed(() => getPace(now.value, intake.value))
const isBehind = computed(() => pace.value.status === 'behind')
const isGoalMet = computed(() => pace.value.status === 'goalMet')

const arc = (amount: number) => {
  const length = Math.min(amount / GOAL, 1) * LENGTH
  return `${length} ${LENGTH}`
}

const message = computed(() => {
  const { status, expected, nextGlassAt } = pace.value
  switch (status) {
    case 'start':
      return { title: 'Start the day with a glass of water', hint: `Today's goal: ${GOAL} ml` }
    case 'behind':
      return pace.value.missing > 2 * GLASS
        ? { title: 'Drink a glass of water now', hint: 'Catch up bit by bit, not all at once' }
        : { title: 'Drink a glass of water now', hint: `By ${toTime(now.value)} it's good to have drunk ${expected} ml` }
    case 'onTrack':
      return { title: 'You\'re drinking at a good pace', hint: `Next glass around ${nextGlassAt}` }
    case 'goalMet':
      return { title: 'Today\'s goal reached', hint: 'That\'s all for today' }
    default:
      return { title: 'Your day is over', hint: 'No need to catch up at night, start fresh tomorrow' }
  }
})

const tone = computed(() => {
  if (isBehind.value) return 'bg-amber-50 text-amber-800'
  if (pace.value.status === 'onTrack' || isGoalMet.value) return 'bg-teal-50 text-teal-800'
  return 'bg-water-50 text-water-700'
})

const add = (amount: number) => {
  intake.value = Math.min(intake.value + amount, GOAL)
}
</script>

<template>
  <div class="mx-auto w-full max-w-md">
    <div aria-live="polite" class="rounded-2xl px-5 py-4" :class="tone">
      <p id="pace-title" class="text-lg font-bold">{{ message.title }}</p>
      <p id="pace-hint" class="text-slate-700">{{ message.hint }}</p>
    </div>

    <div class="relative mx-auto my-7 w-64 sm:w-72">
      <svg viewBox="0 0 200 200" class="-rotate-90" aria-hidden="true">
        <g fill="none" stroke-width="17" stroke-linecap="round">
          <circle cx="100" cy="100" :r="RADIUS" stroke="#d8ecfe" />
          <circle v-if="isBehind" id="pace-due" cx="100" cy="100" :r="RADIUS" stroke="#f59e0b" :stroke-dasharray="arc(pace.expected)" />
          <circle v-if="intake > 0" id="pace-drunk" cx="100" cy="100" :r="RADIUS" :stroke="isGoalMet ? '#149585' : '#2680eb'" :stroke-dasharray="arc(intake)" />
        </g>
      </svg>
      <div class="absolute inset-0 flex flex-col items-center justify-center">
        <p class="text-4xl font-extrabold tabular-nums text-slate-900"><span id="pace-intake">{{ intake }}</span> ml</p>
        <p class="text-slate-600">of {{ GOAL }} ml</p>
        <p v-if="isBehind" id="pace-missing" class="mt-1 font-bold text-amber-800">{{ pace.missing }} ml to catch up</p>
      </div>
    </div>

    <label for="pace-time" class="flex items-baseline justify-between font-semibold text-slate-900">
      Time of day
      <output id="pace-clock" for="pace-time" class="text-2xl font-extrabold tabular-nums">{{ toTime(now) }}</output>
    </label>
    <input
      id="pace-time"
      v-model.number="now"
      type="range"
      :min="DAY_START"
      :max="DAY_END"
      step="15"
      :aria-valuetext="toTime(now)"
      class="h-11 w-full cursor-pointer accent-water-600"
    >

    <div class="mt-3 grid grid-cols-3 gap-2">
      <button type="button" class="min-h-12 whitespace-nowrap rounded-xl bg-water-600 px-1 text-base font-bold sm:text-lg text-white hover:bg-water-700 disabled:opacity-50" :disabled="isGoalMet" data-add="250" @click="add(250)">+250 ml</button>
      <button type="button" class="min-h-12 whitespace-nowrap rounded-xl bg-water-600 px-1 text-base font-bold sm:text-lg text-white hover:bg-water-700 disabled:opacity-50" :disabled="isGoalMet" data-add="500" @click="add(500)">+500 ml</button>
      <button type="button" class="min-h-12 whitespace-nowrap rounded-xl border-2 border-water-600 px-1 text-base font-bold sm:text-lg text-water-700 hover:bg-water-50" data-add="reset" @click="intake = 0">Start over</button>
    </div>
  </div>
</template>
