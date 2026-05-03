import { TagTypes } from "@/redux/tagTypes/tag-types";
import { baseApi } from "../../baseApi";


const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: ({ page = 0, size = 10 }) => ({
                url: `/api/product/get-all-products`,
                method: 'Get',
                params: { page, size }
            }),
            providesTags: [TagTypes.PRODUCT]
        }),

        getFilteredProducts: builder.query({
            query: ({ page = 0, size = 10, searchParams }) => ({
                url: `/api/product/search-products?page=${page}&size=${size}`,
                method: 'GET',
                params: searchParams,
            }),
        }),

        getCategory: builder.query({
            query: () => ({
                url: `/api/category/get-all-categories`,
                method: 'Get',
            }),
            providesTags: [TagTypes.CATEGORY]
        }),

        getSpecialCategory: builder.query({
            query: () => ({
                url: `/api/special-category/get-all-special-categories`,
                method: 'Get',
            }),
            providesTags: [TagTypes.SPECIAL_CATEGORY]
        }),

        // actions
        addProduct: builder.mutation({
            query: ({ body }) => ({
                url: `/api/product/add-product`,
                method: 'Post',
                body: body,
            }),
            invalidatesTags: [TagTypes.PRODUCT]
        }),
        
        updateProduct: builder.mutation({
            query: ({ body, productId }) => ({
                url: `/api/product/update-product-by-id/${productId}`,
                method: 'PUT',
                body: body,
            }),
            invalidatesTags: [TagTypes.PRODUCT]
        }),
        deleteProduct: builder.mutation({
            query: ({ productId }) => ({
                url: `/api/product/delete-product-by-id/${productId}`,
                method: 'DELETE',
            }),
            invalidatesTags: [TagTypes.PRODUCT]
        }),

        addCategory: builder.mutation({
            query: ({ body }) => ({
                url: `/api/category/add-category`,
                method: 'Post',
                body: body,
            }),
            invalidatesTags: [TagTypes.CATEGORY]
        }),
        deleteCategory: builder.mutation({
            query: ({ categoryId }) => ({
                url: `/api/category/delete-category/${categoryId}`,
                method: 'DELETE',
            }),
            invalidatesTags: [TagTypes.CATEGORY]
        }),

        addSpecialCategory: builder.mutation({
            query: ({ body }) => ({
                url: `/api/special-category/add-special-category`,
                method: 'Post',
                body: body,
            }),
            invalidatesTags: [TagTypes.SPECIAL_CATEGORY]
        }),
        deleteSpecialCategory: builder.mutation({
            query: ({ specialCategoryId }) => ({
                url: `/api/special-category/delete-special-category/${specialCategoryId}`,
                method: 'DELETE',
            }),
            invalidatesTags: [TagTypes.SPECIAL_CATEGORY]
        }),

        addOrder: builder.mutation({
            query: ({ body }) => ({
                url: `/api/order/add-order`,
                method: 'Post',
                body: body,
            }),
        }),
    }),
});

export const {
    useGetProductsQuery,
    useGetFilteredProductsQuery,
    useAddProductMutation,
    useDeleteProductMutation,
    useUpdateProductMutation,
    useGetCategoryQuery,
    useGetSpecialCategoryQuery,
    useAddCategoryMutation,
    useDeleteCategoryMutation,
    useAddSpecialCategoryMutation,
    useDeleteSpecialCategoryMutation,
    useAddOrderMutation,
} = productApi;