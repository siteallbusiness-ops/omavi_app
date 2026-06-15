export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
  THEME_MODE: 'theme_mode',
  LOCALE: 'locale',
  ONBOARDING_COMPLETE: 'onboarding_complete',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
  },
  HOME: {
    FEED: '/home/feed',
  },
} as const;

export const QUERY_TAGS = {
  AUTH: 'Auth',
  USER: 'User',
  HOME: 'Home',
  PROFILE: 'Profile',
} as const;
