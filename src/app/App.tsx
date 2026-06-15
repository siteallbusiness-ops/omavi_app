import React from 'react';
import { StatusBar } from 'react-native';
import { AppProviders } from './providers';
import { RootNavigator } from './navigation';
import { useTheme } from '@theme';

const AppContent = () => {
  const { theme } = useTheme();

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <RootNavigator />
    </>
  );
};

const App = () => (
  <AppProviders>
    <AppContent />
  </AppProviders>
);

export default App;
