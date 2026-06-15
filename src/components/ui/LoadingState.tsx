import React, { memo } from 'react';
import { ActivityIndicator, StyleSheet, View, type ViewProps } from 'react-native';
import { useTheme } from '@theme';
import { Text } from './Text';

interface LoadingStateProps extends ViewProps {
  message?: string;
}

export const LoadingState = memo<LoadingStateProps>(({ message, style, ...props }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]} {...props}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message ? (
        <Text variant="body" color="secondary" style={{ marginTop: theme.spacing.md }}>
          {message}
        </Text>
      ) : null}
    </View>
  );
});

LoadingState.displayName = 'LoadingState';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
});
