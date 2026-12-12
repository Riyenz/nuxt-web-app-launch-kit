export function usd(value: number, cents: 0 | 2 = 0): string {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: cents, maximumFractionDigits: cents })
}

export function count(value: number): string {
  return value.toLocaleString('en-US')
}

export function percentOf(part: number, whole: number): number {
  return Math.round((part / whole) * 100)
}

export function percent(value: number, signDisplay: 'auto' | 'exceptZero' = 'auto'): string {
  return `${value.toLocaleString('en-US', { signDisplay })}%`
}
