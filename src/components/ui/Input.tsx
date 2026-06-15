import React, { memo } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { useTheme } from '@theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const Input = memo<InputProps>(
  ({ label, error, style, ...props }) => {
    const { theme } = useTheme();

    return (
      <View style={styles.wrapper}>
        {label ? (
          <Text
            style={[
              styles.label,
              {
                color: theme.colors.text,
                fontSize: theme.typography.fontSize.sm,
                marginBottom: theme.spacing.xs,
              },
            ]}>
            {label}
          </Text>
        ) : null}
        <TextInput
          placeholderTextColor={theme.colors.placeholder}
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.surface,
              borderColor: error ? theme.colors.error : theme.colors.border,
              color: theme.colors.text,
              borderRadius: theme.borderRadius.md,
              paddingHorizontal: theme.spacing.md,
              paddingVertical: theme.spacing.md,
              fontSize: theme.typography.fontSize.md,
            },
            style,
          ]}
          {...props}
        />
        {error ? (
          <Text
            style={[
              styles.error,
              {
                color: theme.colors.error,
                fontSize: theme.typography.fontSize.xs,
                marginTop: theme.spacing.xs,
              },
            ]}>
            {error}
          </Text>
        ) : null}
      </View>
    );
  },
);

Input.displayName = 'Input';

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  label: {
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    width: '100%',
  },
  error: {},
});
