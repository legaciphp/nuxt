import type { H3Event } from 'h3'
import { ApiError, Client } from '#shared/api/client'

/** The httpOnly cookie that holds the API token. Browser JavaScript can't read it. */
export const TOKEN_COOKIE = 'legaci_token'

/** The API client for this request, sending the signed-in user's token. */
export function legaci(event: H3Event): Client {
  const token = getCookie(event, TOKEN_COOKIE)

  return new Client({
    baseUrl: useRuntimeConfig(event).legaciUrl,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })
}

/** Answer with the API's own error status and body, such as a 422 with its field errors. */
export function sendApiError(event: H3Event, error: unknown) {
  if (!(error instanceof ApiError)) throw error

  setResponseStatus(event, error.status)

  return error.body
}
