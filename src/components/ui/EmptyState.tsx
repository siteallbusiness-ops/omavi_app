import React, { memo } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { useTheme } from '@theme';
import { Button } from './Button';
import { Text } from './Text';

interface EmptyStateProps extends ViewProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = memo<EmptyStateProps>(
  ({ title, description, actionLabel, onAction, style, ...props }) => {
    const { theme } = useTheme();

    return (
      <View style={[styles.container, style]} {...props}>
        <Text variant="heading" align="center">
          {title}
        </Text>
        {description ? (
          <Text
            variant="body"
            color="secondary"
            align="center"
            style={{ marginTop: theme.spacing.sm }}>
            {description}
          </Text>
        ) : null}
        {actionLabel && onAction ? (
          <Button
            title={actionLabel}
            onPress={onAction}
            style={{ marginTop: theme.spacing.lg }}
          />
        ) : null}
      </View>
    );
  },
);

EmptyState.displayName = 'EmptyState';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
});
