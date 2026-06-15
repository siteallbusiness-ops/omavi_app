import { baseApi } from '@services/api/baseApi';
import { API_ENDPOINTS } from '@app/constants';
import type { ApiResponse, UpdateProfileRequest, User } from '@services/api/types';

export const profileApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getProfile: builder.query<User, void>({
      query: () => ({
        url: API_ENDPOINTS.USERS.PROFILE,
        method: 'GET',
      }),
      transformResponse: (response: ApiResponse<User>) => response.data,
      providesTags: ['Profile'],
    }),
    updateProfile: builder.mutation<User, UpdateProfileRequest>({
      query: data => ({
        url: API_ENDPOINTS.USERS.UPDATE_PROFILE,
        method: 'PATCH',
        data,
      }),
      transformResponse: (response: ApiResponse<User>) => response.data,
      invalidatesTags: ['Profile', 'User'],
    }),
  }),
});

export const { useGetProfileQuery, useUpdateProfileMutation } = profileApi;
