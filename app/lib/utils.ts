import { twMerge } from 'tailwind-merge'

export type ClassValue = string | number | null | undefined | false | ClassValue[] | Record<string, unknown>

function flatten(value: ClassValue): string[] {
  if (!value) return []
  if (typeof value === 'string' || typeof value === 'number') return [String(value)]
  if (Array.isArray(value)) return value.flatMap(flatten)
  return Object.entries(value).filter(([, isOn]) => Boolean(isOn)).map(([name]) => name)
}

export function cn(...inputs: ClassValue[]): string {
  return twMerge(flatten(inputs).join(' '))
}
