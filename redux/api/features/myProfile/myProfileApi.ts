import Swal from 'sweetalert2';
import { baseApi } from '../../baseApi';
import { tagTypes } from '@/redux/tagTypes/tag-types';

const myProfileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    userInfoShow: builder.query({
      query: () => ({
        url: '/auth/profile',
        method: 'GET',
      }),
      providesTags: [tagTypes.MYPROFILE_EDIT],
    }),
    userInfoEdit: builder.mutation({
      query: (data) => ({
        url: `/auth/edit-profile/${data.id}`,
        method: 'PUT',
        body: data.data,
      }),
      invalidatesTags: [tagTypes.MYPROFILE_EDIT],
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
      invalidatesTags: [tagTypes.USER_DELETE],
    }),
  }),
});

export const {
  useUserInfoShowQuery,
  useUserInfoEditMutation,
  useUserDeleteMutation,
} = myProfileApi;
