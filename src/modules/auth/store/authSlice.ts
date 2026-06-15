import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { STORAGE_KEYS } from '@app/constants';
import { StorageService } from '@services/storage';
import type { User } from '@services/api/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
}

const storedUser = StorageService.getObject<User>(STORAGE_KEYS.USER);
const hasToken = StorageService.contains(STORAGE_KEYS.ACCESS_TOKEN);

const initialState: AuthState = {
  user: storedUser ?? null,
  isAuthenticated: Boolean(hasToken && storedUser),
  isInitialized: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; accessToken: string; refreshToken: string }>,
    ) => {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user;
      state.isAuthenticated = true;
      StorageService.setObject(STORAGE_KEYS.USER, user);
      StorageService.setString(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
      StorageService.setString(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      StorageService.setObject(STORAGE_KEYS.USER, action.payload);
    },
    logout: state => {
      state.user = null;
      state.isAuthenticated = false;
      StorageService.delete(STORAGE_KEYS.USER);
      StorageService.delete(STORAGE_KEYS.ACCESS_TOKEN);
      StorageService.delete(STORAGE_KEYS.REFRESH_TOKEN);
    },
    setInitialized: (state, action: PayloadAction<boolean>) => {
      state.isInitialized = action.payload;
    },
  },
});

export const { setCredentials, setUser, logout, setInitialized } = authSlice.actions;
export const authReducer = authSlice.reducer;

export const selectAuth = (state: { auth: AuthState }) => state.auth;
export const selectUser = (state: { auth: AuthState }) => state.auth.user;
export const selectIsAuthenticated = (state: { auth: AuthState }) =>
  state.auth.isAuthenticated;
export const selectIsAuthInitialized = (state: { auth: AuthState }) =>
  state.auth.isInitialized;
