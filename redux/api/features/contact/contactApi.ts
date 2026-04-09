import { baseApi } from "../../baseApi"


const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    contactUs: builder.mutation({
      query: (data) => ({
        url: '/auth/contact-us',
        method: 'POST',
        body: data,
      }),
    }),
  }),
})

export const { useContactUsMutation } = contactApi
