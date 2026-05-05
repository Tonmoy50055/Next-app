import { TagTypes } from '@/redux/tagTypes/tag-types'
import { baseApi } from '../../baseApi'

type OrdersResponse = {
  replyMessage: {
    content: any[]
  }
  success: boolean
}

const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrderdata: builder.query<OrdersResponse,void>({
      query: () => ({
            url: 'api/order/get-all-orders',
          method:"GET"
        }),
        providesTags:[TagTypes.ORDERS]
    }),
  }),
})

export const {
    useGetOrderdataQuery
}=ordersApi