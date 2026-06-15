import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { ReduxProvider } from './ReduxProvider';
import { ThemeProvider } from '@theme';
import { LocalizationProvider } from './LocalizationProvider';

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => (
  <GestureHandlerRootView style={styles.flex}>
    <SafeAreaProvider>
      <ReduxProvider>
        <LocalizationProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LocalizationProvider>
      </ReduxProvider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
