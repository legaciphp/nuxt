/**
 * Forwards the browser's API calls to Legaci with the token from the
 * cookie. Sign-in has its own routes, so tokens never pass through here.
 */
export default defineEventHandler((event) => {
  const path = getRouterParam(event, 'path') ?? ''

  if (path === 'auth' || path.startsWith('auth/')) {
    throw createError({ statusCode: 404 })
  }

  // The cookie is sent automatically, so refuse writes from other sites.
  const origin = getRequestHeader(event, 'origin')

  if (!['GET', 'HEAD'].includes(event.method) && origin && new URL(origin).host !== getRequestHost(event, { xForwardedHost: true })) {
    throw createError({ statusCode: 403, statusMessage: 'Cross-site request refused' })
  }

  const token = getCookie(event, TOKEN_COOKIE)
  const target = useRuntimeConfig(event).legaciUrl.replace(/\/+$/, '') + '/' + path + getRequestURL(event).search

  return proxyRequest(event, target, {
    headers: { cookie: '', ...(token ? { authorization: `Bearer ${token}` } : {}) },
  })
})
