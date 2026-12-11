import type { LocationQueryValue } from 'vue-router'

export function authRedirectTarget(redirect: LocationQueryValue | LocationQueryValue[] | undefined) {
  const target = Array.isArray(redirect) ? redirect[0] : redirect

  if (target && target.startsWith('/') && !target.startsWith('//') && !target.startsWith('/\\')) {
    return target
  }

  return '/app/dashboard'
}
