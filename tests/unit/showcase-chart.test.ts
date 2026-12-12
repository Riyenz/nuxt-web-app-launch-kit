import { describe, expect, it } from 'vitest'
import { barLayout, linePath, plot, smoothAreaPath } from '../../app/lib/showcase/chart'
import { dailySales } from '../../app/lib/showcase/dashboard'

const area = { width: 100, height: 32, inset: 2 }

describe('plot', () => {
  it('spreads the points across the width, with the highest value at the top inset and the lowest at the bottom inset', () => {
    expect(plot([1, 3, 2], area)).toEqual([{ x: 0, y: 30 }, { x: 50, y: 2 }, { x: 100, y: 16 }])
  })

  it('draws a flat series through the middle', () => {
    expect(plot([5, 5, 5], area).map(point => point.y)).toEqual([16, 16, 16])
  })

  it('keeps every day of the shop\'s month inside the phone card', () => {
    const heights = plot(dailySales.map(day => day.revenue), { width: 310, height: 88, inset: 8 }).map(point => point.y)

    expect(Math.min(...heights)).toBe(8)
    expect(Math.max(...heights)).toBe(80)
  })
})

describe('linePath', () => {
  it('joins the points with straight lines', () => {
    expect(linePath([1, 2, 3], area)).toBe('M0,30 L50,16 L100,2')
  })
})

describe('smoothAreaPath', () => {
  it('curves between points and closes the area along the bottom edge', () => {
    const chart = smoothAreaPath([0, 10], { width: 310, height: 88, inset: 8 })

    expect(chart.line).toBe('M0,80 C155,80 155,8 310,8')
    expect(chart.area).toBe('M0,80 C155,80 155,8 310,8 L310,88 L0,88 Z')
    expect(chart.end).toEqual({ x: 310, y: 8 })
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
