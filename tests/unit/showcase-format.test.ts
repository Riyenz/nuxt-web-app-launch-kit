import { describe, expect, it } from 'vitest'
import { count, percent, percentOf, usd } from '../../app/lib/showcase/format'

describe('usd', () => {
  it('writes whole dollars by default and cents when asked', () => {
    expect(usd(48210)).toBe('$48,210')
    expect(usd(86, 2)).toBe('$86.00')
    expect(usd(28.5, 2)).toBe('$28.50')
  })
})

describe('count', () => {
  it('groups thousands', () => {
    expect(count(1224)).toBe('1,224')
  })
})

describe('percent', () => {
  it('shows a change with its sign only when asked', () => {
    expect(percent(12.4)).toBe('12.4%')
    expect(percent(12.4, 'exceptZero')).toBe('+12.4%')
    expect(percent(-3.1, 'exceptZero')).toBe('-3.1%')
  })
})

describe('percentOf', () => {
  it('rounds the share to a whole percent', () => {
    expect(percentOf(1224, 2000)).toBe(61)
    expect(percentOf(48210, 67000)).toBe(72)
  })
})
