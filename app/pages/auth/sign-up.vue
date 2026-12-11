<template>
  <UContainer>
    <div class="flex min-h-[70vh] items-center justify-center py-12">
      <div class="w-full max-w-md">
        <UPageCard>
          <UAuthForm
            title="Create an account"
            icon="hugeicons:user-add-01"
            :fields="fields"
            :submit="{ label: 'Sign up', disabled: !captchaToken }"
            :loading="isSubmitting"
            @submit="submit"
          >
            <template #description>
              Already have an account?
              <ULink
                :to="{ path: '/auth/sign-in', query: { redirect: route.query.redirect } }"
              >
                Sign in
              </ULink>
            </template>

            <template #validation>
              <div ref="turnstileBox" />
              <UAlert
                v-if="isTurnstileLoadFailed"
                color="error"
                icon="hugeicons:alert-02"
                title="The bot check didn't load. Check your connection or ad blocker, then reload the page."
              />
              <UAlert
                v-if="errorMessage"
                color="error"
                icon="hugeicons:alert-02"
                :title="errorMessage"
              />
            </template>
          </UAuthForm>
        </UPageCard>
      </div>
    </div>
  </UContainer>
</template>

<script lang="ts" setup>
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import { authRedirectTarget } from '~/utils/auth-redirect'

type SignUpForm = { name: string, email: string, password: string }

const route = useRoute()
const { signUp } = useAuthStore()

const fields: AuthFormField[] = [
  { name: 'name', type: 'text', label: 'Name', required: true },
  { name: 'email', type: 'email', label: 'Email', required: true },
  { name: 'password', type: 'password', label: 'Password', required: true }
]

const errorMessage = ref('')
const isSubmitting = ref(false)
const turnstileBox = useTemplateRef<HTMLElement>('turnstileBox')
const { token: captchaToken, isLoadFailed: isTurnstileLoadFailed, reset: resetTurnstile } = useTurnstile(turnstileBox)

async function submit(event: FormSubmitEvent<SignUpForm>) {
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    const error = await signUp(event.data.name, event.data.email, event.data.password, captchaToken.value)
    if (error) {
      errorMessage.value = error
      resetTurnstile()
      return
    }

    await navigateTo(authRedirectTarget(route.query.redirect))
  } finally {
    isSubmitting.value = false
  }
}
</script>
