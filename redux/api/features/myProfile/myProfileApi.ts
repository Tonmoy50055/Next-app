import Swal from 'sweetalert2';
import { baseApi } from '../../baseApi';

const myProfileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    userInfoShow: builder.query({
      query: () => ({
        url: '/auth/profile',
        method: 'GET',
      }),
    }),
    userInfoEdit: builder.mutation({
      query: (data) => ({
        url: `/auth/edit-profile/${data.id}`,
        method: 'PUT',
        body: data.data,
      }),
    }),
    userDelete: builder.mutation({
      query: ({ id }) => ({
        url: `/auth/delete-profile/${id}`,
        method: 'DELETE',
      }),
      async onQueryStarted(_, { queryFulfilled }) {
        try {
          const res = await queryFulfilled;
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: res?.data?.message ?? 'User Deleted!',
            showConfirmButton: false,
            timer: 1500,
          });
        } catch (error: any) {
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: error?.message ?? 'Error!',
            showConfirmButton: false,
            timer: 1500,
          });
        }
      },
    }),
  }),
});

export const {
  useUserInfoShowQuery,
  useUserInfoEditMutation,
  useUserDeleteMutation,
} = myProfileApi;
