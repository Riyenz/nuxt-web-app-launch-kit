export type Point = { x: number, y: number }

export type PlotArea = { width: number, height: number, inset: number }

export type Bar<T> = {
  item: T
  leftPercent: number
  widthPercent: number
  centerPercent: number
  topPercent: number
  isPeak: boolean
}

function round(value: number) {
  return Math.round(value * 100) / 100
}

function plot(values: readonly number[], area: PlotArea): Point[] {
  const min = Math.min(...values)
  const span = Math.max(...values) - min
  const lastIndex = Math.max(values.length - 1, 1)
  const drawableHeight = area.height - area.inset * 2

  return values.map((value, index) => ({
    x: round((index / lastIndex) * area.width),
    y: round(area.inset + (span === 0 ? 0.5 : 1 - (value - min) / span) * drawableHeight)
  }))
}

export function linePath(values: readonly number[], area: PlotArea): string {
  return plot(values, area).map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'}${x},${y}`).join(' ')
}

export function smoothAreaPath(values: readonly number[], area: PlotArea): { line: string, area: string, end: Point } {
  const points = plot(values, area)
  const [first] = points
  if (!first) return { line: '', area: '', end: { x: 0, y: area.height } }

  const curves = points.slice(1).map((point, index) => {
    const previous = points[index]!
    const middle = round((previous.x + point.x) / 2)
    return `C${middle},${previous.y} ${middle},${point.y} ${point.x},${point.y}`
  })
  const line = [`M${first.x},${first.y}`, ...curves].join(' ')
  const end = points[points.length - 1]!

  return { line, area: `${line} L${end.x},${area.height} L${first.x},${area.height} Z`, end }
}

export function barLayout<T>(
  items: readonly T[],
  valueOf: (item: T) => number,
  { gapPercent, headroom }: { gapPercent: number, headroom: number }
): { bars: Bar<T>[], peak: Bar<T> } {
  const values = items.map(valueOf)
  const highest = Math.max(...values)
  const ceiling = highest * headroom
  const widthPercent = (100 - gapPercent * (items.length - 1)) / items.length
  const peakIndex = values.indexOf(highest)

  const bars = items.map((item, index) => {
    const leftPercent = index * (widthPercent + gapPercent)
    return {
      item,
      leftPercent: round(leftPercent),
      widthPercent: round(widthPercent),
      centerPercent: round(leftPercent + widthPercent / 2),
      topPercent: round(100 - (valueOf(item) / ceiling) * 100),
      isPeak: index === peakIndex
    }
  })

  return { bars, peak: bars.reduce((peak, bar) => (bar.isPeak ? bar : peak)) }
}
