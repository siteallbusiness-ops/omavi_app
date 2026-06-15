import React, { memo } from 'react';
import { ScrollView, StyleSheet, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@theme';

export interface ScreenLayoutProps extends ViewProps {
  scrollable?: boolean;
  padded?: boolean;
  safeArea?: boolean;
}

export const ScreenLayout = memo<ScreenLayoutProps>(
  ({
    children,
    scrollable = false,
    padded = true,
    safeArea = true,
    style,
    ...props
  }) => {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    const containerStyle = [
      styles.container,
      {
        backgroundColor: theme.colors.background,
        paddingTop: safeArea ? insets.top : 0,
        paddingBottom: safeArea ? insets.bottom : 0,
        paddingHorizontal: padded ? theme.spacing.md : 0,
      },
      style,
    ];

    if (scrollable) {
      return (
        <ScrollView
          style={containerStyle}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          {...props}>
          {children}
        </ScrollView>
      );
    }

    return (
      <View style={containerStyle} {...props}>
        {children}
      </View>
    );
  },
);

ScreenLayout.displayName = 'ScreenLayout';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
