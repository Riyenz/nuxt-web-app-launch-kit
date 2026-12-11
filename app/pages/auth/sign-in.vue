<template>
  <UContainer>
    <div class="flex min-h-[70vh] items-center justify-center py-12">
      <div class="w-full max-w-md">
        <UPageCard>
          <UAuthForm
            title="Sign in"
            icon="hugeicons:login-02"
            :fields="fields"
            :submit="{ label: 'Sign in' }"
            :loading="isSubmitting"
            @submit="submit"
          >
            <template #description>
              No account yet?
              <ULink
                :to="{ path: '/auth/sign-up', query: { redirect: route.query.redirect } }"
              >
                Sign up
              </ULink>
            </template>

            <template
              v-if="errorMessage"
              #validation
            >
              <UAlert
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

type SignInForm = { email: string, password: string }

const route = useRoute()
const { signIn } = useAuthStore()

const fields: AuthFormField[] = [
  { name: 'email', type: 'email', label: 'Email', required: true },
  { name: 'password', type: 'password', label: 'Password', required: true }
]

const errorMessage = ref('')
const isSubmitting = ref(false)

async function submit(event: FormSubmitEvent<SignInForm>) {
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    const error = await signIn(event.data.email, event.data.password)
    if (error) {
      errorMessage.value = error
      return
    }

    await navigateTo(authRedirectTarget(route.query.redirect))
  } finally {
    isSubmitting.value = false
  }
}
</script>
