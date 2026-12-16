/**
 * FEATURE FLAGS — every flag in the site lives in this one file.
 *
 * To toggle a flag: flip `enabled` below, then restart `npm run dev` (or
 * rebuild). The site is a static export, so flags are fixed at build time.
 *
 * To add a flag:
 *   1. Add an entry below with `enabled`, a one-line `description` and the
 *      `added` date (YYYY-MM-DD).
 *   2. Read it with `isFeatureEnabled("yourFlag")`. The name is type-checked,
 *      so a typo fails the build instead of silently reading `undefined`.
 *   3. Keep both code paths working until the flag is removed.
 *
 * To retire a flag: once a decision sticks, delete the entry, then delete
 * the losing code path. TypeScript will point at every place that read it.
 * The `added` date makes stale flags easy to spot.
 */

export interface IFeatureFlag {
  /** Whether the feature is on in this build. */
  enabled: boolean;
  /** What turning the flag on changes, in one line. */
  description: string;
  /** When the flag was added (YYYY-MM-DD), to spot stale flags. */
  added: string;
}

export const featureFlags = {
  sectionSnapScroll: {
    enabled: false,
    description:
      "Home page moves section by section on desktop (wheel scrolls through long sections, then jumps to the next). Off = classic page scroll.",
    added: "2026-12-15",
  },
} as const satisfies Record<string, IFeatureFlag>;

export type FeatureFlagName = keyof typeof featureFlags;

/** Read a flag. The name must be a key of `featureFlags`. */
export const isFeatureEnabled = (name: FeatureFlagName): boolean =>
  featureFlags[name].enabled;
