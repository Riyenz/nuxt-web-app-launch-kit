import { describe, expect, it } from 'vitest'
import { barLayout, linePath, smoothAreaPath } from '../../app/lib/showcase/chart'

const SPARKLINE = { width: 100, height: 32, inset: 2 }

describe('linePath', () => {
  it('runs left to right with the highest value at the top inset and the lowest at the bottom inset', () => {
    expect(linePath([1, 2, 3], SPARKLINE)).toBe('M0,30 L50,16 L100,2')
  })

  it('draws a flat series as a level line through the middle', () => {
    expect(linePath([5, 5, 5], SPARKLINE)).toBe('M0,16 L50,16 L100,16')
  })
})

describe('smoothAreaPath', () => {
  const phoneCard = { width: 310, height: 88, inset: 8 }

  it('curves between points and closes the area along the bottom edge', () => {
    const chart = smoothAreaPath([0, 10], phoneCard)

    expect(chart.line).toBe('M0,80 C155,80 155,8 310,8')
    expect(chart.area).toBe('M0,80 C155,80 155,8 310,8 L310,88 L0,88 Z')
    expect(chart.end).toEqual({ x: 310, y: 8 })
  })

  it('keeps every point of a real month inside the card', () => {
    const month = [1480, 1920, 1710, 1390, 1660, 2140, 2480, 2950, 2310, 1820, 1990, 2260, 1640]
    const numbers = smoothAreaPath(month, phoneCard).line.match(/-?\d+(\.\d+)?/g)!.map(Number)
    const ys = numbers.filter((_, index) => index % 2 === 1)

    expect(Math.min(...ys)).toBe(8)
    expect(Math.max(...ys)).toBe(80)
  })

  it('returns empty paths for no data', () => {
    expect(smoothAreaPath([], phoneCard).line).toBe('')
  })
})

describe('barLayout', () => {
  it('splits the width into equal bars and gaps and marks the tallest bar as the peak', () => {
    const { bars, peak } = barLayout([1, 4, 2], value => value, { gapPercent: 2, headroom: 1.25 })

    expect(bars).toEqual([
      { item: 1, leftPercent: 0, widthPercent: 32, centerPercent: 16, topPercent: 80, isPeak: false },
      { item: 4, leftPercent: 34, widthPercent: 32, centerPercent: 50, topPercent: 20, isPeak: true },
      { item: 2, leftPercent: 68, widthPercent: 32, centerPercent: 84, topPercent: 60, isPeak: false }
    ])
    expect(peak.item).toBe(4)
  })

  it('fills the full width', () => {
    const { bars } = barLayout([3, 1, 2, 5, 4], value => value, { gapPercent: 1.5, headroom: 1.1 })
    const last = bars[bars.length - 1]!

    expect(last.leftPercent + last.widthPercent).toBeCloseTo(100, 1)
  })
})
