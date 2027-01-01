# Water Tracker Hydration website

The website of the Water Tracker Hydration app: https://hydration.ihumbak.website

- `pages/index.vue`: home page. `components/PaceDemo.vue` repeats the pace rule of the app (`utils/pace.ts`).
- `components/FeatureTour.vue`: the pinned feature tour. CSS scroll-driven animations only; browsers without them, and people who prefer reduced motion, get plain sections.
- `public/app-screens/`: full square-cornered screens (720 x 1561) without the phone. The components draw the frame, the rounded corners and the camera cut-out.
- `legal/privacy-policy.md` and `legal/terms.md`: legal texts. Update the effective date with every change.
- `/privacy-policy` is linked from the app stores and `/app-ads.txt` is read by AdMob. Both addresses must keep working.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
