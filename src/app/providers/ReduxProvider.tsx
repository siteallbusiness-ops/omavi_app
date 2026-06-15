import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from '../store';
import { setInitialized } from '@modules/auth/store/authSlice';
import { useAppDispatch } from '../store/hooks';

interface ReduxProviderProps {
  children: React.ReactNode;
}

const AuthBootstrap: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setInitialized(true));
  }, [dispatch]);

  return <>{children}</>;
};

export const ReduxProvider: React.FC<ReduxProviderProps> = ({ children }) => (
  <Provider store={store}>
    <AuthBootstrap>{children}</AuthBootstrap>
  </Provider>
);
