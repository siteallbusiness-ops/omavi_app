import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Text } from '@components/ui';
import { ScreenLayout } from '@components/layouts';
import { completeOnboarding } from '@app/store/appSlice';
import { useAppDispatch } from '@app/store/hooks';
import { useTheme } from '@theme';

export const OnboardingScreen = memo(() => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const dispatch = useAppDispatch();

  const handleComplete = useCallback(() => {
    dispatch(completeOnboarding());
  }, [dispatch]);

  return (
    <ScreenLayout>
      <View style={[styles.content, { padding: theme.spacing.lg }]}>
        <Text variant="title" align="center">
          {t('onboarding.welcome')}
        </Text>
        <Text
          variant="body"
          color="secondary"
          align="center"
          style={{ marginTop: theme.spacing.md, marginBottom: theme.spacing.xl }}>
          Build scalable mobile experiences with Omavi.
        </Text>
        <Button title={t('onboarding.getStarted')} onPress={handleComplete} fullWidth />
      </View>
    </ScreenLayout>
  );
});

OnboardingScreen.displayName = 'OnboardingScreen';

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
  },
});
