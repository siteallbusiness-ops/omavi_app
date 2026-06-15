import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios';
import { env } from '@app/config';
import { API_ENDPOINTS, STORAGE_KEYS } from '@app/constants';
import { StorageService } from '@services/storage';
import type { ApiError, ApiResponse, AuthTokens } from './types';

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null): void => {
  failedQueue.forEach(promise => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });
  failedQueue = [];
};

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  timeout: env.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = StorageService.getString(STORAGE_KEYS.ACCESS_TOKEN);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  response => response,
  async (error: AxiosError<ApiResponse<unknown>>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(normalizeAxiosError(error));
    }

    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(token => {
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${token}`;
        }
        return axiosInstance(originalRequest);
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    const refreshToken = StorageService.getString(STORAGE_KEYS.REFRESH_TOKEN);

    if (!refreshToken) {
      processQueue(error, null);
      isRefreshing = false;
      clearAuthStorage();
      return Promise.reject(normalizeAxiosError(error));
    }

    try {
      const response = await axios.post<ApiResponse<AuthTokens>>(
        `${env.API_BASE_URL}${API_ENDPOINTS.AUTH.REFRESH}`,
        { refreshToken },
      );

      const tokens = response.data.data;
      StorageService.setString(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
      StorageService.setString(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);

      processQueue(null, tokens.accessToken);
      isRefreshing = false;

      if (originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${tokens.accessToken}`;
      }

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);
      isRefreshing = false;
      clearAuthStorage();
      return Promise.reject(normalizeAxiosError(error));
    }
  },
);

export const setupAxiosInterceptors = (): void => {
  // Interceptors are registered on module load; this export documents intent.
};

const clearAuthStorage = (): void => {
  StorageService.delete(STORAGE_KEYS.ACCESS_TOKEN);
  StorageService.delete(STORAGE_KEYS.REFRESH_TOKEN);
  StorageService.delete(STORAGE_KEYS.USER);
};

export const normalizeAxiosError = (error: AxiosError<ApiResponse<unknown>>): ApiError => {
  if (error.response) {
    return {
      status: error.response.status,
      message: error.response.data?.message ?? error.message,
      code: error.code,
    };
  }

  return {
    status: 0,
    message: error.message || 'Network error',
    code: error.code,
  };
};
