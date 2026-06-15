import React, { useCallback, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { STORAGE_KEYS } from '@app/constants';
import { StorageService } from '@services/storage';
import { ThemeContext } from './useTheme';
import { createTheme } from './tokens';
import type { ThemeMode } from './types';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemScheme = useColorScheme();
  const storedMode = StorageService.getString(STORAGE_KEYS.THEME_MODE) as
    | ThemeMode
    | undefined;

  const [themeMode, setThemeModeState] = useState<ThemeMode>(
    storedMode ?? 'system',
  );

  const isDark = useMemo(() => {
    if (themeMode === 'system') {
      return systemScheme === 'dark';
    }
    return themeMode === 'dark';
  }, [themeMode, systemScheme]);

  const theme = useMemo(() => createTheme(isDark), [isDark]);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    StorageService.setString(STORAGE_KEYS.THEME_MODE, mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeMode(isDark ? 'light' : 'dark');
  }, [isDark, setThemeMode]);

  const value = useMemo(
    () => ({ theme, themeMode, setThemeMode, toggleTheme }),
    [theme, themeMode, setThemeMode, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
