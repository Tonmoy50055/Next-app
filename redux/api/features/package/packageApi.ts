import { tagTypes } from '@/redux/tagTypes/tag-types'
import { baseApi } from '../../baseApi'

const packageAPi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    allPackages: builder.query({
      query: () => ({
        url: '/tour/getAllPackages',
        method: 'GET',
      }),
      //   providesTags: [tagTypes.PACKAGE],
    }),
    getAllAgentPackages: builder.query({
      query: () => ({
        url: '/package/get-all-packages',
        method: 'GET',
      }),
      providesTags: [tagTypes.PACKAGE],
    }),
    getAgentPackagesById: builder.query({
      query: (id: string) => ({
        url: `/package/get-package-by-id/${id}`,
        method: 'GET',
      }),
    }),
    packageByID: builder.query({
      query: ({ packId }) => ({
        url: `/tour/getPackage/${packId}`,
        method: 'GET',
      }),
      //   providesTags: [tagTypes.PACKAGE],
    }),
    addPackage: builder.mutation({
      query: ({ data }) => ({
        url: '/package/add-package',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [tagTypes.PACKAGE],
    }),
    addConsultantRequest: builder.mutation({
      query: ({ data }) => ({
        url: '/consultation-request/add-consultation-request',
        method: 'POST',
        body: data,
      }),
    }),
    getAllPackagesByRegion: builder.query({
      query: (region) => ({
        url: `/package/get-all-packages-by-region/${region}`,
        method: 'GET',
      }),
    }),
    getAllPackagesByCountry: builder.query({
      query: (country) => ({
        url: `/package/get-all-packages-by-country/${country}`,
        method: 'GET',
      }),
    }),
    getAllPackagesByType: builder.query({
      query: (type) => ({
        url: `/package/get-all-packages-by-type?packageType=${type}`,
        method: 'GET',
      }),
    }),
    updatePackageById: builder.mutation({
      query: ({ id, data }) => ({
        url: `/package/update-package-by-id/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: [tagTypes.PACKAGE],
    }),
    addCountry: builder.mutation({
      query: (data) => ({
        url: '/country/add-country',
        method: 'POST',
        body: data,
      }),
    }),
    getAllCountries: builder.query({
      query: () => ({
        url: '/country/get-all-country',
        method: 'GET',
      }),
    }),
    addPlaceByCountryId: builder.mutation({
      query: ({
        countryId,
        placeName,
      }: {
        countryId: string
        placeName: string
      }) => ({
        url: `/place/add-place-by-country-id/${countryId}`,
        method: 'POST',
        body: {placeName},
      }),
    }),
    getAllPlaceByCountry: builder.query({
      query: (country) => ({
        url: `/country/get-all-place-by-country/${country}`,
        method: 'GET',
      }),
    }),
    deletePackageById: builder.mutation({
      query: ({ packageId }: { packageId: string }) => ({
        url: `/package/delete-package-by-id/${packageId}`,
        method: 'DELETE',
      }),
      invalidatesTags: [tagTypes.PACKAGE],
    }),

    // Air ticket
    addAirTicketRequest: builder.mutation({
      query: (data) => ({
        url: '/air-ticket-request/add-air-ticket-request',
        method: 'POST',
        body: data,
      }),
    }),


  }),
})

export const {
  useAllPackagesQuery,
  usePackageByIDQuery,
  useAddPackageMutation,
  useAddConsultantRequestMutation,
  useGetAllPackagesByRegionQuery,
  useGetAllPackagesByCountryQuery,
  useGetAllPackagesByTypeQuery,
  useUpdatePackageByIdMutation,

  useGetAllAgentPackagesQuery,
  useGetAgentPackagesByIdQuery,

  // country
  useAddCountryMutation,
  useGetAllCountriesQuery,
  useAddPlaceByCountryIdMutation,
  useGetAllPlaceByCountryQuery,

  // package
  useDeletePackageByIdMutation,

  // air ticket
  useAddAirTicketRequestMutation,
} = packageAPi
