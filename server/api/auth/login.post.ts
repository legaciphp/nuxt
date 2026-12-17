import type { LoginInput } from '#shared/api/client'

/**
 * Signs in through the API and keeps the token in an httpOnly cookie, so it
 * never reaches browser JavaScript.
 */
export default defineEventHandler(async (event) => {
  const body = await readBody<LoginInput>(event)

  try {
    const session = await legaci(event).authLogin({ email: body?.email ?? '', password: body?.password ?? '' })

    setCookie(event, TOKEN_COOKIE, session.token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: !import.meta.dev,
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    })
  } catch (error) {
    return sendApiError(event, error)
  }

  setResponseStatus(event, 204)
})
