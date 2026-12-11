import type { ShallowRef } from 'vue'

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

let scriptLoad: Promise<Turnstile> | undefined

function loadTurnstile() {
  scriptLoad ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => {
      const turnstile = (window as Window & { turnstile?: Turnstile }).turnstile
      if (turnstile) resolve(turnstile)
      else reject(new Error('Cloudflare Turnstile loaded without its API'))
    }
    script.onerror = () => {
      scriptLoad = undefined
      script.remove()
      reject(new Error('Could not load Cloudflare Turnstile'))
    }
    document.head.append(script)
  })

  return scriptLoad
}

export function useTurnstile(container: Readonly<ShallowRef<HTMLElement | null>>) {
  const token = ref('')
  const isLoadFailed = ref(false)
  const { turnstileSiteKey } = useRuntimeConfig().public

  let turnstile: Turnstile | undefined
  let widgetId: string | undefined

  onMounted(async () => {
    try {
      turnstile = await loadTurnstile()
    } catch (error) {
      console.error(error)
      isLoadFailed.value = true
      return
    }

    if (!container.value) return

    widgetId = turnstile.render(container.value, {
      'sitekey': turnstileSiteKey,
      'size': 'flexible',
      'callback': (answer: string) => {
        token.value = answer
      },
      'expired-callback': () => {
        token.value = ''
      },
      'error-callback': () => {
        token.value = ''
      }
    })
  })

  onBeforeUnmount(() => {
    if (turnstile && widgetId) turnstile.remove(widgetId)
  })

  function reset() {
    token.value = ''
    if (turnstile && widgetId) turnstile.reset(widgetId)
  }

  return { token, isLoadFailed, reset }
}
