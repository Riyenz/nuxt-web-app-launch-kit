import { describe, expect, it } from 'vitest'
import { fitPlans, ordersLabel, plans, priceFor } from '../../app/lib/showcase/pricing'

function fitFor(ordersPerMonth: number, name: string) {
  return fitPlans(ordersPerMonth).plans.find(fit => fit.plan.name === name)!
}

describe('fitPlans', () => {
  it('picks Growth for a shop with 900 orders a month and says how much of each plan it would use', () => {
    const { best, plans: fits } = fitPlans(900)

    expect(best.name).toBe('Growth')
    expect(fits.filter(fit => fit.isBest).map(fit => fit.plan.name)).toEqual(['Growth'])
    expect(fitFor(900, 'Starter')).toMatchObject({ usedPercent: 100, usageNote: 'Your shop would outgrow this' })
    expect(fitFor(900, 'Growth')).toMatchObject({ usedPercent: 45, usageNote: 'You\'d use 45% of it' })
    expect(fitFor(900, 'Scale')).toMatchObject({ usedPercent: 18, usageNote: 'No limit, however busy it gets' })
  })

  it('keeps a shop on a plan right up to its limit', () => {
    expect(fitPlans(200).best.name).toBe('Starter')
    expect(fitFor(200, 'Starter').usageNote).toBe('You\'d use 100% of it')
    expect(fitPlans(250).best.name).toBe('Growth')
    expect(fitPlans(2000).best.name).toBe('Growth')
    expect(fitPlans(2050).best.name).toBe('Scale')
  })

  it('labels each plan by its order limit', () => {
    expect(fitPlans(600).plans.map(fit => fit.limitLabel)).toEqual(['Up to 200', 'Up to 2,000', 'Unlimited'])
  })

  it('lists the plans from the smallest order limit to the largest', () => {
    const limits = plans.map(plan => plan.orderLimit)

    expect(limits).toEqual([...limits].sort((left, right) => left - right))
  })
})

describe('priceFor', () => {
  const growth = plans.find(plan => plan.name === 'Growth')!

  it('shows the monthly price with the yearly rate as the alternative', () => {
    expect(priceFor(growth, 'monthly')).toEqual({ perMonth: 49, note: 'or $39 a month, billed yearly' })
  })

  it('shows the yearly rate with the yearly bill and the saving', () => {
    expect(priceFor(growth, 'yearly')).toEqual({ perMonth: 39, note: 'Billed $468 a year, you save $120' })
  })
})

describe('ordersLabel', () => {
  it('formats the slider value and marks the top of the range as open-ended', () => {
    expect(ordersLabel(600)).toBe('600 orders')
    expect(ordersLabel(1250)).toBe('1,250 orders')
    expect(ordersLabel(5000)).toBe('5,000+ orders')
  })
})
