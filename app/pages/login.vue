<script setup lang="ts">
import type { ValidationErrorResponse } from '#shared/api/client'

const email = ref('')
const password = ref('')
const pending = ref(false)
const message = ref('')
const errors = ref<Record<string, string[]>>({})

async function signIn() {
  pending.value = true
  message.value = ''
  errors.value = {}

  try {
    await $fetch('/api/auth/login', { method: 'POST', body: { email: email.value, password: password.value } })
    useUser().value = null
    await navigateTo('/')
  } catch (error: any) {
    const body = error.data as Partial<ValidationErrorResponse> | undefined
    errors.value = body?.errors ?? {}
    message.value = body?.errors ? '' : body?.message ?? 'Something went wrong. Try again.'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <form @submit.prevent="signIn">
    <h1>Sign in</h1>
    <label>
      Email
      <input v-model="email" type="email" autocomplete="username">
      <p v-for="error in errors.email" :key="error" class="error">{{ error }}</p>
    </label>
    <label>
      Password
      <input v-model="password" type="password" autocomplete="current-password">
      <p v-for="error in errors.password" :key="error" class="error">{{ error }}</p>
    </label>
    <button :disabled="pending">{{ pending ? 'Signing in…' : 'Sign in' }}</button>
    <p v-if="message" class="error" role="alert">{{ message }}</p>
  </form>
</template>
