import React, { memo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '@theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<PressableProps, 'children'> {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = memo<ButtonProps>(
  ({
    title,
    variant = 'primary',
    size = 'md',
    loading = false,
    fullWidth = false,
    disabled,
    style,
    ...props
  }) => {
    const { theme } = useTheme();
    const isDisabled = disabled || loading;

    const variantStyles = getVariantStyles(theme.colors, variant);
    const sizeStyles = getSizeStyles(theme, size);

    return (
      <Pressable
        accessibilityRole="button"
        disabled={isDisabled}
        style={({ pressed }) => [
          styles.base,
          variantStyles.container,
          sizeStyles.container,
          fullWidth && styles.fullWidth,
          pressed && !isDisabled && styles.pressed,
          isDisabled && styles.disabled,
          style as ViewStyle,
        ]}
        {...props}>
        {loading ? (
          <ActivityIndicator
            color={variantStyles.text.color as string}
            size="small"
          />
        ) : (
          <Text style={[styles.text, variantStyles.text, sizeStyles.text]}>
            {title}
          </Text>
        )}
      </Pressable>
    );
  },
);

Button.displayName = 'Button';

const getVariantStyles = (
  colors: ReturnType<typeof useTheme>['theme']['colors'],
  variant: ButtonVariant,
): { container: ViewStyle; text: TextStyle } => {
  switch (variant) {
    case 'secondary':
      return {
        container: { backgroundColor: colors.secondary },
        text: { color: colors.background },
      };
    case 'outline':
      return {
        container: {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.primary,
        },
        text: { color: colors.primary },
      };
    case 'ghost':
      return {
        container: { backgroundColor: 'transparent' },
        text: { color: colors.primary },
      };
    default:
      return {
        container: { backgroundColor: colors.primary },
        text: { color: colors.background },
      };
  }
};

const getSizeStyles = (
  theme: ReturnType<typeof useTheme>['theme'],
  size: ButtonSize,
): { container: ViewStyle; text: TextStyle } => {
  switch (size) {
    case 'sm':
      return {
        container: {
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
        },
        text: { fontSize: theme.typography.fontSize.sm },
      };
    case 'lg':
      return {
        container: {
          paddingVertical: theme.spacing.md + 4,
          paddingHorizontal: theme.spacing.xl,
        },
        text: { fontSize: theme.typography.fontSize.lg },
      };
    default:
      return {
        container: {
          paddingVertical: theme.spacing.md,
          paddingHorizontal: theme.spacing.lg,
        },
        text: { fontSize: theme.typography.fontSize.md },
      };
  }
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  fullWidth: {
    width: '100%',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: '600',
  },
});
