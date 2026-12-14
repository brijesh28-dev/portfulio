import { describe, expect, it } from 'vitest'
import { PORTFOLIO_CONTENT, SECTION_ORDER, getProjectBySlug } from '@/config/portfolioContent'

describe('PORTFOLIO_CONTENT', () => {
  it('defines all six ordered Living Matter sections', () => {
    expect(SECTION_ORDER.map((item) => item.id)).toEqual([
      'arrival',
      'identity',
      'exhibition',
      'capabilities',
      'playground',
      'connection',
    ])
  })

  it('provides unique project slugs and resolves them cleanly', () => {
    const slugs = PORTFOLIO_CONTENT.exhibition.projects.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs.length).toBeGreaterThanOrEqual(4)

    const first = PORTFOLIO_CONTENT.exhibition.projects[0]
    expect(first).toBeDefined()
    expect(getProjectBySlug(first!.slug)?.title).toBe(first!.title)
    expect(getProjectBySlug('non-existent-slug')).toBeUndefined()
  })

  it('contains capabilities and playground experiments with valid sculpture presets', () => {
    expect(PORTFOLIO_CONTENT.capabilities.nodes.length).toBeGreaterThanOrEqual(4)
    expect(PORTFOLIO_CONTENT.playground.experiments.length).toBeGreaterThanOrEqual(3)
  })
})
