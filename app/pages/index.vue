<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const user = useUser()

async function signOut() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  user.value = null
  await navigateTo('/login')
}
</script>

<template>
  <section v-if="user">
    <h1>Hello, {{ user.name }}</h1>
    <dl>
      <dt>Email</dt>
      <dd>{{ user.email }}</dd>
      <dt>Member since</dt>
      <!-- created_at is a Date: the generated client converts it. -->
      <dd>{{ user.created_at.toLocaleDateString(undefined, { dateStyle: 'long' }) }}</dd>
    </dl>
    <button @click="signOut">Sign out</button>
  </section>
</template>
