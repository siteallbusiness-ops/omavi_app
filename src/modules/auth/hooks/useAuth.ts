import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@app/store/hooks';
import {
  logout as logoutAction,
  selectAuth,
  selectIsAuthenticated,
  selectUser,
  setCredentials,
  setUser,
} from '../store/authSlice';
import {
  useGetMeQuery,
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
} from '../services/authApi';
import type { LoginRequest, RegisterRequest } from '@services/api/types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector(selectAuth);
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const [loginMutation, loginState] = useLoginMutation();
  const [registerMutation, registerState] = useRegisterMutation();
  const [logoutMutation, logoutState] = useLogoutMutation();

  useGetMeQuery(undefined, {
    skip: !isAuthenticated,
  });

  const login = useCallback(
    async (credentials: LoginRequest) => {
      const result = await loginMutation(credentials).unwrap();
      dispatch(
        setCredentials({
          user: result.user,
          accessToken: result.tokens.accessToken,
          refreshToken: result.tokens.refreshToken,
        }),
      );
      return result;
    },
    [dispatch, loginMutation],
  );

  const register = useCallback(
    async (credentials: RegisterRequest) => {
      const result = await registerMutation(credentials).unwrap();
      dispatch(
        setCredentials({
          user: result.user,
          accessToken: result.tokens.accessToken,
          refreshToken: result.tokens.refreshToken,
        }),
      );
      return result;
    },
    [dispatch, registerMutation],
  );

  const logout = useCallback(async () => {
    try {
      await logoutMutation().unwrap();
    } finally {
      dispatch(logoutAction());
    }
  }, [dispatch, logoutMutation]);

  const updateUser = useCallback(
    (updatedUser: Parameters<typeof setUser>[0]) => {
      dispatch(setUser(updatedUser));
    },
    [dispatch],
  );

  return {
    user,
    isAuthenticated,
    isInitialized: auth.isInitialized,
    login,
    register,
    logout,
    updateUser,
    isLoading: loginState.isLoading || registerState.isLoading || logoutState.isLoading,
    loginError: loginState.error,
    registerError: registerState.error,
  };
};
