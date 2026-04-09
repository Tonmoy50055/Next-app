import { useAuthStore } from '@/zustand/useAuthStore'
import { baseApi } from '../../baseApi'
import { verifyToken } from '@/data/verifyToken'

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (userInfo) => ({
        url: '/auth/login',
        method: 'POST',
        body: userInfo,
      }),
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          const user = verifyToken(data?.replyMessage?.token)
          useAuthStore.getState().setUser({ user, token: data?.replyMessage?.token })
        } catch (error) {
          console.log('error', error)
        }
      },
    }),
    register: builder.mutation({
      query: (userInfo) => ({
        url: '/auth/signup',
        method: 'POST',
        body: userInfo,
      }),
    }),
    sendEmail: builder.mutation({
      query: ({ recipient, msgBody, subject }) => ({
        url: '/auth/send-mail',
        method: 'POST',
        body: { recipient, msgBody, subject },
      }),
    }),
    changePassword: builder.mutation({
      query: (data) => ({
        url: '/auth/change-password',
        method: 'PUT',
        body: data,
      }),
    }),
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: '/auth/forgot-password',
        method: 'PUT',
        body: email,
      }),
    }),
  }),
})

export const {
  useLoginMutation,
  useRegisterMutation,
  useSendEmailMutation,
  useChangePasswordMutation,
  useForgotPasswordMutation,
} = authApi
