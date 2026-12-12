import { count, percentOf, usd } from './format'

export type PlanName = 'Starter' | 'Growth' | 'Scale'

export type BillingPeriod = 'monthly' | 'yearly'

export type Plan = {
  name: PlanName
  note: string
  monthlyPrice: number
  yearlyPrice: number
  orderLimit: number
  channelCount: number
  seats: number
  extras: readonly string[]
}

export type PlanFit = {
  plan: Plan
  isBest: boolean
  limitLabel: string
  usedPercent: number
  usageNote: string
}

export type PlanPrice = { perMonth: number, note: string }

export const ORDER_SLIDER = { min: 50, max: 5000, step: 50, initial: 600 } as const

export const plans: Record<PlanName, Plan> = {
  Starter: { name: 'Starter', note: 'For a shop just getting going.', monthlyPrice: 19, yearlyPrice: 15, orderLimit: 200, channelCount: 2, seats: 1, extras: ['Live order feed', 'Stock alerts', 'Email support'] },
  Growth: { name: 'Growth', note: 'For shops selling every day.', monthlyPrice: 49, yearlyPrice: 39, orderLimit: 2000, channelCount: 3, seats: 3, extras: ['Everything in Starter', 'Customer lists and notes', 'Payout tracking'] },
  Scale: { name: 'Scale', note: 'For teams and several stores.', monthlyPrice: 99, yearlyPrice: 79, orderLimit: Number.POSITIVE_INFINITY, channelCount: 6, seats: 10, extras: ['Everything in Growth', 'Reports you can export', 'Priority chat support'] }
}

const plansBySize = Object.values(plans).sort((left, right) => left.orderLimit - right.orderLimit)

export const planIncludes = ['14-day free trial', 'No card to start', 'Payments through Stripe', 'Cancel any time'] as const

export const billing: Record<BillingPeriod, { label: string, price: (plan: Plan) => PlanPrice }> = {
  monthly: {
    label: 'Monthly',
    price: plan => ({ perMonth: plan.monthlyPrice, note: `or ${usd(plan.yearlyPrice)} a month, billed yearly` })
  },
  yearly: {
    label: 'Yearly',
    price: plan => ({
      perMonth: plan.yearlyPrice,
      note: `Billed ${usd(plan.yearlyPrice * 12)} a year, you save ${usd((plan.monthlyPrice - plan.yearlyPrice) * 12)}`
    })
  }
}

function usage(plan: Plan, ordersPerMonth: number): Pick<PlanFit, 'usedPercent' | 'usageNote'> {
  if (!Number.isFinite(plan.orderLimit)) {
    return { usedPercent: percentOf(Math.min(ordersPerMonth, ORDER_SLIDER.max), ORDER_SLIDER.max), usageNote: 'No limit, however busy it gets' }
  }
  if (ordersPerMonth > plan.orderLimit) {
    return { usedPercent: 100, usageNote: 'Your shop would outgrow this' }
  }
  const usedPercent = percentOf(ordersPerMonth, plan.orderLimit)
  return { usedPercent, usageNote: `You'd use ${usedPercent}% of it` }
}

export function fitPlans(ordersPerMonth: number): { best: Plan, plans: PlanFit[] } {
  const best = plansBySize.find(plan => ordersPerMonth <= plan.orderLimit) ?? plans.Scale

  return {
    best,
    plans: Object.values(plans).map(plan => ({
      plan,
      isBest: plan === best,
      limitLabel: Number.isFinite(plan.orderLimit) ? `Up to ${count(plan.orderLimit)}` : 'Unlimited',
      ...usage(plan, ordersPerMonth)
    }))
  }
}

export function priceFor(plan: Plan, period: BillingPeriod): PlanPrice {
  return billing[period].price(plan)
}

export function ordersLabel(ordersPerMonth: number): string {
  const suffix = ordersPerMonth >= ORDER_SLIDER.max ? '+' : ''
  return `${count(ordersPerMonth)}${suffix} orders`
}
