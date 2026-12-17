import type { User } from '#shared/api/client'

/** The signed-in user, loaded by the auth middleware. */
export const useUser = () => useState<User | null>('user', () => null)
