import { baseApi } from "../../baseApi";


const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // actions
        addProduct: builder.mutation({
            query: (body) => ({
                url: `/api/product/add-product`,
                method: 'Post',
                body: body,
            })
        }),
    }),
});

export const {
    useAddProductMutation,
} = productApi;