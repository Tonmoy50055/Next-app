import { CountryDetails, GetAllCountryResponse, TQueryParam } from '@/types'
import { baseApi } from '../../baseApi'
import { tagTypes } from '@/redux/tagTypes/tag-types'

const visaApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllCountry: builder.query<
      GetAllCountryResponse,
      TQueryParam[] | undefined
    >({
      query: (args) => {
        const params = new URLSearchParams()
        if (Array.isArray(args)) {
          args.forEach((item) => {
            params.append(item.name, String(item.value))
          })
        }
        return {
          url: `/visa/get-all-countries`,
          method: 'GET',
          params: params,
        }
      },
      providesTags: [tagTypes.VISA],
    }),
    getCountryByCountryName: builder.query({
      query: (args) => {
        const params = new URLSearchParams()
        params.append('name', args)
        return {
          url: `/visa/fetch-guide`,
          method: 'GET',
          params: params,
        }
      },
      providesTags: [tagTypes.VISA],
    }),
  }),
})

export const { useGetAllCountryQuery, useGetCountryByCountryNameQuery } =
  visaApi
