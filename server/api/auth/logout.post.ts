/**
 * Revokes the token in the API and forgets it here. Signing out still
 * clears the cookie when the token had already expired.
 */
export default defineEventHandler(async (event) => {
  if (getCookie(event, TOKEN_COOKIE)) {
    await legaci(event).authLogout().catch(() => {})
  }

  deleteCookie(event, TOKEN_COOKIE, { path: '/' })
  setResponseStatus(event, 204)
})
