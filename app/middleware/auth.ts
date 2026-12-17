import { ApiError } from '#shared/api/client'

/** Pages with `middleware: 'auth'` need a signed-in user; others are sent to /login. */
export default defineNuxtRouteMiddleware(async () => {
  const user = useUser()

  if (user.value) return

  try {
    user.value = await useLegaci().usersMe()
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return navigateTo('/login')
    throw error
  }
})
