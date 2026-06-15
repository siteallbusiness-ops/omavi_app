import React, { memo } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { useTheme } from '@theme';
import { Button } from './Button';
import { Text } from './Text';

interface ErrorStateProps extends ViewProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = memo<ErrorStateProps>(
  ({ message = 'Something went wrong', onRetry, style, ...props }) => {
    const { theme } = useTheme();

    return (
      <View style={[styles.container, style]} {...props}>
        <Text variant="heading" align="center" color="error">
          {message}
        </Text>
        {onRetry ? (
          <Button
            title="Retry"
            variant="outline"
            onPress={onRetry}
            style={{ marginTop: theme.spacing.lg }}
          />
        ) : null}
      </View>
    );
  },
);

ErrorState.displayName = 'ErrorState';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
});
