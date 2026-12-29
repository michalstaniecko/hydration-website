/**
 * The pace rule from the mobile app (utils/pace.ts in water-tracker-hydration):
 * the daily goal is spread evenly over the activity hours, and a drink is due
 * only once a whole glass is.
 */
export const DAY_START = 8 * 60
export const DAY_END = 22 * 60
export const GOAL = 2000
export const GLASS = 250

export type Pace = {
  status: 'start' | 'behind' | 'onTrack' | 'goalMet' | 'dayOver'
  expected: number
  missing: number
  nextGlassAt: string
}

export function toTime(minutes: number): string {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
}

export function getPace(now: number, intake: number): Pace {
  const none = { expected: 0, missing: 0, nextGlassAt: '' }
  if (intake >= GOAL) return { ...none, status: 'goalMet' }
  if (now >= DAY_END) return { ...none, status: 'dayOver' }

  const elapsed = Math.max(0, now - DAY_START) / (DAY_END - DAY_START)
  const expected = Math.round((GOAL * elapsed) / 10) * 10
  const nextDrink = Math.min(intake + GLASS, GOAL)
  if (expected >= nextDrink) {
    return { status: 'behind', expected, missing: expected - intake, nextGlassAt: '' }
  }

  const dueAt = DAY_START + (nextDrink / GOAL) * (DAY_END - DAY_START)
  return {
    status: intake > 0 ? 'onTrack' : 'start',
    expected,
    missing: 0,
    nextGlassAt: toTime(Math.min(Math.ceil(dueAt / 5) * 5, DAY_END)),
  }
}
