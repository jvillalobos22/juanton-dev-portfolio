import { describe, it, expect } from 'vitest'
import { featureFlags, isFeatureEnabled, FeatureFlagName } from './featureFlags'

const entries = Object.entries(featureFlags) as [
  FeatureFlagName,
  (typeof featureFlags)[FeatureFlagName],
][]

describe('featureFlags', () => {
  it.each(entries)('%s is fully described', (_name, flag) => {
    expect(typeof flag.enabled).toBe('boolean')
    expect(flag.description.trim().length).toBeGreaterThan(0)
    expect(flag.added).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(Number.isNaN(Date.parse(flag.added))).toBe(false)
  })

  it.each(entries)('isFeatureEnabled reads %s from the config', (name, flag) => {
    expect(isFeatureEnabled(name)).toBe(flag.enabled)
  })
})
