export const QA_ACCOUNTS = {
  owner: { email: 'qa-owner@example.com', password: 'launchkit-qa-owner', name: 'QA Owner' }
}

const TEST_CAPTCHA_ANSWER = 'XXXX.DUMMY.TOKEN.XXXX'

export async function signInQaAccount(request, baseURL, account) {
  if (process.env.NEON_BRANCH === 'production') {
    throw new Error('Refusing to sign in a QA account with .env pointed at the production Neon branch. Use `make dev-local`, or `neon checkout development`.')
  }

  const url = new URL(baseURL)
  const headers = { origin: url.origin }
  const { email, password, name } = account

  let response = await request.post('/api/auth/sign-in/email', { data: { email, password }, headers })

  const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  if (response.status() === 401 && isLocal) {
    response = await request.post('/api/auth/sign-up/email', {
      data: { email, password, name },
      headers: { ...headers, 'x-captcha-response': TEST_CAPTCHA_ANSWER }
    })
  }

  if (!response.ok()) {
    throw new Error(`Could not sign in ${email}: ${response.status()} ${await response.text()}`)
  }
}
