import type { ThemeColors, ThemeSpacing, ThemeTypography, ThemeBorderRadius } from './types';

export const spacing: ThemeSpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const typography: ThemeTypography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    title: 32,
  },
  lineHeight: {
    sm: 18,
    md: 22,
    lg: 28,
  },
};

export const borderRadius: ThemeBorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const lightColors: ThemeColors = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  secondary: '#7C3AED',
  background: '#FFFFFF',
  surface: '#F8FAFC',
  card: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#64748B',
  border: '#E2E8F0',
  error: '#DC2626',
  success: '#16A34A',
  warning: '#D97706',
  overlay: 'rgba(15, 23, 42, 0.5)',
  disabled: '#94A3B8',
  placeholder: '#94A3B8',
};

export const darkColors: ThemeColors = {
  primary: '#3B82F6',
  primaryDark: '#2563EB',
  secondary: '#8B5CF6',
  background: '#0F172A',
  surface: '#1E293B',
  card: '#1E293B',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  border: '#334155',
  error: '#EF4444',
  success: '#22C55E',
  warning: '#F59E0B',
  overlay: 'rgba(0, 0, 0, 0.6)',
  disabled: '#64748B',
  placeholder: '#64748B',
};

export const createTheme = (isDark: boolean) => ({
  colors: isDark ? darkColors : lightColors,
  spacing,
  typography,
  borderRadius,
  isDark,
});
