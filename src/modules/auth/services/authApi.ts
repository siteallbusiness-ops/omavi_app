import { baseApi } from '@services/api/baseApi';
import { API_ENDPOINTS } from '@app/constants';
import type {
  ApiResponse,
  AuthTokens,
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  User,
} from '@services/api/types';

interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: credentials => ({
        url: API_ENDPOINTS.AUTH.LOGIN,
        method: 'POST',
        data: credentials,
      }),
      transformResponse: (response: ApiResponse<AuthResponse>) => response.data,
      invalidatesTags: ['Auth', 'User'],
    }),
    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: credentials => ({
        url: API_ENDPOINTS.AUTH.REGISTER,
        method: 'POST',
        data: credentials,
      }),
      transformResponse: (response: ApiResponse<AuthResponse>) => response.data,
      invalidatesTags: ['Auth', 'User'],
    }),
    forgotPassword: builder.mutation<{ message: string }, ForgotPasswordRequest>({
      query: data => ({
        url: API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
        method: 'POST',
        data,
      }),
      transformResponse: (response: ApiResponse<{ message: string }>) => response.data,
    }),
    getMe: builder.query<User, void>({
      query: () => ({
        url: API_ENDPOINTS.AUTH.ME,
        method: 'GET',
      }),
      transformResponse: (response: ApiResponse<User>) => response.data,
      providesTags: ['User'],
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: API_ENDPOINTS.AUTH.LOGOUT,
        method: 'POST',
      }),
      invalidatesTags: ['Auth', 'User', 'Home', 'Profile'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useGetMeQuery,
  useLogoutMutation,
} = authApi;
