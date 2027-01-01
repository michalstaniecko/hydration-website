<script setup lang="ts">
const scenes = [
  {
    name: 'goal',
    title: 'Log a drink in one tap',
    text: 'Quick buttons for your glass, bottle or can. Reach your goal and the ring turns green.',
    src: '/app-screens/goal.webp',
    alt: 'Today screen with a full green ring: 2100 of 2000 ml, today\'s goal reached',
    chips: [
      { label: 'Glass', value: '+250 ml' },
      { label: 'Bottle', value: '+500 ml' },
      { label: 'Can', value: '+330 ml' },
    ],
  },
  {
    name: 'widget',
    title: 'Add a glass from your home screen',
    text: 'The widget shows today\'s progress and adds a glass without opening the app.',
    src: '/app-screens/widget.webp',
    alt: 'Home screen with two widgets showing 1500 ml of 2000 ml',
    chips: [
      { label: 'Today', value: '1500 ml' },
      { label: 'One tap', value: '+250 ml' },
      { label: 'Daily goal', value: '75%' },
    ],
  },
  {
    name: 'statistics',
    title: 'See your week or month',
    text: 'A chart with your average, the share of days you met your goal and your current streak.',
    src: '/app-screens/statistics.webp',
    alt: 'Statistics screen with a weekly water intake chart',
    chips: [
      { label: 'Average', value: '2114 ml' },
      { label: 'Current streak', value: '4 days' },
      { label: 'Goal achieved', value: '86%' },
    ],
  },
  {
    name: 'reminders',
    title: 'Reminders that know when to stop',
    text: 'Every 1, 2 or 3 hours, only in your activity hours. After three without a drink, the app goes quiet.',
    src: '/app-screens/reminders.webp',
    alt: 'Settings screen with activity hours and reminders',
    chips: [
      { label: 'Day starts', value: '8:00' },
      { label: 'Remind me', value: 'Every 2 hours' },
      { label: 'Day ends', value: '22:00' },
    ],
  },
  {
    name: 'dark',
    title: 'Easy on your eyes at night',
    text: 'Pick the light or dark theme, or let the app follow your phone.',
    src: '/app-screens/dark.webp',
    alt: 'Today screen in the dark theme: 1250 of 2000 ml drunk',
    chips: [
      { label: 'Already drunk', value: '1250 ml' },
      { label: 'Next glass', value: '18:30' },
      { label: 'Left for today', value: '750 ml' },
    ],
  },
]
</script>

<template>
  <section class="tour" aria-labelledby="tour" :style="{ '--scenes': scenes.length }">
    <div class="stage">
      <h2 id="tour" class="sr-only">What the app does</h2>
      <ul class="scenes">
        <li v-for="(scene, index) in scenes" :key="scene.name" class="scene" :class="scene.name" :style="{ '--scene': index }">
          <div class="copy">
            <h3>{{ scene.title }}</h3>
            <p>{{ scene.text }}</p>
          </div>
          <div class="device">
            <div class="frame">
              <div class="glass">
                <img :src="scene.src" :alt="scene.alt" width="720" height="1561" decoding="async">
                <div class="island" />
              </div>
            </div>
            <div v-for="(chip, chipIndex) in scene.chips" :key="chip.label" class="chip" :class="`chip-${chipIndex + 1}`" aria-hidden="true">
              <span>{{ chip.label }}</span>
              <strong>{{ chip.value }}</strong>
            </div>
          </div>
        </li>
      </ul>
      <div class="progress" aria-hidden="true">
        <span v-for="(scene, index) in scenes" :key="scene.name" :style="{ '--scene': index }" />
      </div>
    </div>
  </section>
</template>

<!-- Without scroll-driven animations, or with reduced motion, the scenes are
     plain coloured bands under each other. -->
<style scoped>
.tour {
  --phone: min(68vw, 280px);
  --header: 64px;
  --sky: #d8ecfe;
  --mint: #a8ede2;
  --paper: #ffffff;
  --sun: #fcd980;
  --night: #061940;
}
.scene {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  align-items: center;
  gap: 32px 56px;
  padding: 72px max(32px, calc((100% - 1152px) / 2));
}
.goal { background: var(--sky); }
.widget { background: var(--mint); }
.statistics { background: var(--paper); }
.reminders { background: var(--sun); }
.dark { background: var(--night); }
.copy {
  color: #061940;
}
.dark .copy {
  color: #fff;
}
h3 {
  margin: 0 0 16px;
  max-width: 12ch;
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.copy p {
  max-width: 36ch;
  font-size: clamp(17px, 1.6vw, 21px);
  line-height: 1.5;
}
.device {
  position: relative;
  justify-self: center;
  width: var(--phone);
}
.frame {
  position: relative;
  z-index: 1;
  padding: 2.6%;
  border-radius: 15.5% / 7.4%;
  background: #0b0f17;
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / 0.2),
    0 28px 56px -16px rgb(6 25 64 / 0.45);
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
.chip {
  position: absolute;
  z-index: 2;
  display: grid;
  gap: 2px;
  padding: 14px 20px;
  border-radius: 20px;
  background: #fff;
  color: #061940;
  box-shadow: 0 18px 40px -12px rgb(6 25 64 / 0.4);
  font-size: 15px;
  line-height: 1.3;
  white-space: nowrap;
}
.chip strong {
  font-size: 24px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
/* --travel is the depth of a chip: the further it travels, the closer it seems. */
.chip-1 {
  --travel: 90svh;
  top: 16%;
  right: 78%;
}
.chip-2 {
  --travel: 130svh;
  top: 42%;
  left: 80%;
  background: #1868d8;
  color: #fff;
}
.chip-3 {
  --travel: 78svh;
  z-index: 0;
  top: 74%;
  right: 96%;
}
.progress {
  display: none;
}

@media (max-width: 780px) {
  .scene {
    grid-template-columns: minmax(0, 1fr);
    padding: 56px 20px;
    overflow: clip;
  }
  .chip {
    padding: 10px 14px;
    border-radius: 16px;
    font-size: 13px;
  }
  .chip strong {
    font-size: 18px;
  }
  .chip-1 {
    right: 72%;
  }
  .chip-2 {
    left: 70%;
  }
  .chip-3 {
    z-index: 2;
    right: 74%;
  }
}

/* Pinned: the stage holds still for the length of .tour and scrolling plays the scenes. */
@supports (animation-timeline: view()) and (animation-range: contain 0% contain 100%) {
  @media (prefers-reduced-motion: no-preference) and (min-height: 560px) {
    .tour {
      --stage: calc(100svh - var(--header));
      --phone: min(26vw, 350px, calc(var(--stage) * 0.86 * 0.475));
      --copy-travel: 24svh;
      --length: calc(100% / var(--scenes));
      /* The pace: scroll distance per scene. A longer distance plays the scenes slower. */
      height: calc(100svh + var(--scenes) * 240svh);
      view-timeline: --tour block;
      view-timeline-inset: var(--header) 0px;
    }
    .stage,
    .copy,
    .frame,
    .glass img,
    .chip,
    .progress span::before {
      animation-duration: auto;
      animation-timing-function: linear;
      animation-fill-mode: both;
      animation-timeline: --tour;
    }
    .stage {
      position: sticky;
      top: var(--header);
      height: var(--stage);
      overflow: clip;
      background: var(--sky);
      animation-name: backdrop;
      animation-range: contain 0% contain 100%;
    }
    .scenes {
      display: grid;
      height: 100%;
    }
    .scene {
      grid-area: 1 / 1;
      padding-block: 0;
      background: none;
      pointer-events: none;
      overflow: visible;
    }
    .copy {
      animation-name: copy-pass;
      animation-range: contain calc(var(--scene) * var(--length) - 0.5%) contain calc((var(--scene) + 1) * var(--length) + 0.5%);
    }
    .scene:first-child .copy {
      animation-name: copy-leave;
    }
    .scene:last-child .copy {
      animation-name: copy-enter;
    }
    .frame {
      animation-name: sway;
      animation-range: contain 0% contain 100%;
    }
    /* All phones move as one. The next screen slides up inside the first frame. */
    .scene:not(:first-child) .frame {
      background: none;
      box-shadow: none;
    }
    .scene:not(:first-child) .glass img {
      animation-name: screen-enter;
      animation-timing-function: cubic-bezier(0.3, 0, 0.2, 1);
      animation-range: contain calc(var(--scene) * var(--length) - 5%) contain calc(var(--scene) * var(--length) + 4%);
    }
    .chip {
      animation-name: drift;
      animation-range: contain calc(var(--scene) * var(--length) - 4%) contain calc((var(--scene) + 1) * var(--length) + 4%);
    }
    .scene:first-child .chip {
      animation-name: drift-away;
    }
    .scene:last-child .chip {
      animation-name: drift-in;
    }
    .progress {
      position: absolute;
      bottom: 20px;
      left: 0;
      right: 0;
      display: flex;
      justify-content: center;
      gap: 8px;
    }
    .progress span {
      width: 36px;
      height: 5px;
      overflow: clip;
      border-radius: 5px;
      background: rgb(38 128 235 / 0.28);
    }
    .progress span::before {
      content: '';
      display: block;
      height: 100%;
      background: #2680eb;
      transform-origin: 0 50%;
      animation-name: fill;
      animation-range: contain calc(var(--scene) * var(--length)) contain calc((var(--scene) + 1) * var(--length));
    }
  }
  @media (prefers-reduced-motion: no-preference) and (min-height: 560px) and (max-width: 780px) {
    .tour {
      --phone: min(60vw, calc(var(--stage) * 0.62 * 0.475));
      --copy-travel: 9svh;
    }
    .scene {
      grid-template-rows: 30% minmax(0, 1fr);
      gap: 0;
    }
    .copy {
      align-self: end;
      padding-bottom: 20px;
    }
    .device {
      align-self: start;
    }
    h3 {
      max-width: none;
      margin-bottom: 8px;
      font-size: clamp(26px, 8vw, 36px);
    }
    .copy p {
      font-size: 16px;
      line-height: 1.4;
    }
    .progress {
      bottom: 14px;
    }
  }
}

/* One fifth of the way per scene. */
@keyframes backdrop {
  0%, 17% { background-color: var(--sky); }
  22%, 37% { background-color: var(--mint); }
  42%, 57% { background-color: var(--paper); }
  62%, 77% { background-color: var(--sun); }
  82%, 100% { background-color: var(--night); }
}
@keyframes copy-pass {
  0% { opacity: 0; translate: 0 var(--copy-travel); }
  20%, 82% { opacity: 1; translate: 0 0; }
  100% { opacity: 0; translate: 0 calc(-1 * var(--copy-travel)); }
}
@keyframes copy-leave {
  0%, 82% { opacity: 1; translate: 0 0; }
  100% { opacity: 0; translate: 0 calc(-1 * var(--copy-travel)); }
}
@keyframes copy-enter {
  0% { opacity: 0; translate: 0 var(--copy-travel); }
  20%, 100% { opacity: 1; translate: 0 0; }
}
/* The shadow keeps the edge visible when a white screen covers a white one. It
   starts at zero, so that a waiting screen casts none into the phone. */
@keyframes screen-enter {
  from { translate: 0 101%; box-shadow: 0 -8px 24px rgb(6 25 64 / 0); }
  20% { box-shadow: 0 -8px 24px rgb(6 25 64 / 0.22); }
  to { translate: 0 0; box-shadow: 0 -8px 24px rgb(6 25 64 / 0.22); }
}
@keyframes sway {
  0% { transform: perspective(1400px) rotateY(-14deg) rotateZ(3deg); }
  33% { transform: perspective(1400px) rotateY(10deg) rotateZ(-2deg); }
  66% { transform: perspective(1400px) rotateY(-10deg) rotateZ(2deg); }
  100% { transform: perspective(1400px) rotateY(0) rotateZ(0); }
}
/* Fast through the edges, slow past the phone. */
@keyframes drift {
  0% { translate: 0 var(--travel); }
  30% { translate: 0 calc(var(--travel) * 0.08); }
  70% { translate: 0 calc(var(--travel) * -0.08); }
  100% { translate: 0 calc(var(--travel) * -1.2); }
}
@keyframes drift-away {
  0% { translate: 0 calc(var(--travel) * 0.12); }
  70% { translate: 0 calc(var(--travel) * -0.08); }
  100% { translate: 0 calc(var(--travel) * -1.2); }
}
@keyframes drift-in {
  0% { translate: 0 var(--travel); }
  30% { translate: 0 calc(var(--travel) * 0.08); }
  100% { translate: 0 calc(var(--travel) * -0.08); }
}
@keyframes fill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
</style>
