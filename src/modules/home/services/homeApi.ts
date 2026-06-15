import { baseApi } from '@services/api/baseApi';
import { API_ENDPOINTS } from '@app/constants';
import type { ApiResponse, HomeFeedItem, PaginatedResponse } from '@services/api/types';

interface FeedParams {
  page?: number;
  perPage?: number;
}

export const homeApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getFeed: builder.query<PaginatedResponse<HomeFeedItem>, FeedParams>({
      query: ({ page = 1, perPage = 20 } = {}) => ({
        url: API_ENDPOINTS.HOME.FEED,
        method: 'GET',
        params: { page, perPage },
      }),
      transformResponse: (response: ApiResponse<PaginatedResponse<HomeFeedItem>>) =>
        response.data,
      providesTags: result =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Home' as const, id })),
              { type: 'Home', id: 'LIST' },
            ]
          : [{ type: 'Home', id: 'LIST' }],
    }),
  }),
});

export const { useGetFeedQuery, useLazyGetFeedQuery } = homeApi;
