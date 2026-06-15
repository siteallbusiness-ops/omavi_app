import React, { memo } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { ScreenLayout, type ScreenLayoutProps } from './ScreenLayout';

interface KeyboardAwareLayoutProps extends ScreenLayoutProps {
  keyboardVerticalOffset?: number;
}

export const KeyboardAwareLayout = memo<KeyboardAwareLayoutProps>(
  ({ children, keyboardVerticalOffset = 0, ...props }) => (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={keyboardVerticalOffset}>
      <ScreenLayout {...props}>{children}</ScreenLayout>
    </KeyboardAvoidingView>
  ),
);

KeyboardAwareLayout.displayName = 'KeyboardAwareLayout';

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
