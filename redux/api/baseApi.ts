import { verifyToken } from '@/data/verifyToken'
import { useAuthStore } from '@/zustand/useAuthStore'
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react'
import { Mutex } from 'async-mutex'
import { tagTypesList } from '../tagTypes/tag-types'

const mutex = new Mutex()
export const baseQuery = fetchBaseQuery({
  baseUrl: 'https://clothing-app-backend-l2bf.onrender.com',
  credentials: 'include',
  prepareHeaders: (headers) => {
    const token = useAuthStore.getState().token
    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }
    return headers
  },
})

export const baseQueryWithRefreshToken: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  await mutex.waitForUnlock()
  let result = await baseQuery(args, api, extraOptions)
  const { logout, setUser } = useAuthStore.getState()
  if (
    result.error &&
    (result.error.status === 401 || result.error.status === 403)
  ) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire()
      try {
        const response = await fetch(
          'https://api.genztravels.net/auth/refresh-token',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            credentials: 'include',
          },
        )
        const data = await response.json()
        if (data.success) {
          const token = data?.replyMessage?.token
          const user = verifyToken(token)
          setUser({ user, token })
          result = await baseQuery(args, api, extraOptions)
        } else {
          logout()
        }
      } finally {
        release()
      }
    } else {
      await mutex.waitForUnlock()
      result = await baseQuery(args, api, extraOptions)
    }
  }
  return result
}

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: baseQueryWithRefreshToken,
  tagTypes: tagTypesList,
  endpoints: () => ({}),
})
