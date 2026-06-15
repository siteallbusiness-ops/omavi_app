import React, { memo } from 'react';
import { StyleSheet, Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { useTheme } from '@theme';

type TextVariant = 'title' | 'heading' | 'body' | 'caption' | 'label';
type TextColor = 'primary' | 'secondary' | 'error' | 'success';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: TextColor;
  align?: 'left' | 'center' | 'right';
}

export const Text = memo<TextProps>(
  ({ variant = 'body', color = 'primary', align = 'left', style, ...props }) => {
    const { theme } = useTheme();

    const colorMap: Record<TextColor, string> = {
      primary: theme.colors.text,
      secondary: theme.colors.textSecondary,
      error: theme.colors.error,
      success: theme.colors.success,
    };

    const variantStyles = getVariantStyles(theme, variant);

    return (
      <RNText
        style={[
          styles.base,
          variantStyles,
          { color: colorMap[color], textAlign: align },
          style,
        ]}
        {...props}
      />
    );
  },
);

Text.displayName = 'Text';

const getVariantStyles = (
  theme: ReturnType<typeof useTheme>['theme'],
  variant: TextVariant,
) => {
  switch (variant) {
    case 'title':
      return {
        fontSize: theme.typography.fontSize.title,
        fontWeight: '700' as const,
        lineHeight: theme.typography.lineHeight.lg + 8,
      };
    case 'heading':
      return {
        fontSize: theme.typography.fontSize.xl,
        fontWeight: '600' as const,
        lineHeight: theme.typography.lineHeight.lg,
      };
    case 'caption':
      return {
        fontSize: theme.typography.fontSize.xs,
        fontWeight: '400' as const,
        lineHeight: theme.typography.lineHeight.sm,
      };
    case 'label':
      return {
        fontSize: theme.typography.fontSize.sm,
        fontWeight: '500' as const,
        lineHeight: theme.typography.lineHeight.sm,
      };
    default:
      return {
        fontSize: theme.typography.fontSize.md,
        fontWeight: '400' as const,
        lineHeight: theme.typography.lineHeight.md,
      };
  }
};

const styles = StyleSheet.create({
  base: {},
});
