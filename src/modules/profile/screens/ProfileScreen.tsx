import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, LoadingState, Text } from '@components/ui';
import { ScreenLayout } from '@components/layouts';
import { useTheme } from '@theme';
import { getInitials } from '@utils/formatters';
import type { ProfileStackParamList } from '@shared-types/navigation';
import { useAuth } from '@modules/auth';
import { useGetProfileQuery } from '../services/profileApi';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileScreen'>;

export const ProfileScreen = memo<Props>(({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const { isLoading } = useGetProfileQuery(undefined, { skip: !user });

  const handleLogout = useCallback(async () => {
    await logout();
  }, [logout]);

  if (isLoading && !user) {
    return (
      <ScreenLayout>
        <LoadingState />
      </ScreenLayout>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <ScreenLayout scrollable>
      <View style={[styles.content, { paddingVertical: theme.spacing.xl }]}>
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.borderRadius.full,
            },
          ]}>
          <Text variant="title" style={{ color: theme.colors.background }}>
            {getInitials(user.firstName, user.lastName)}
          </Text>
        </View>

        <Text variant="heading" align="center" style={{ marginTop: theme.spacing.lg }}>
          {user.firstName} {user.lastName}
        </Text>
        <Text variant="body" color="secondary" align="center">
          {user.email}
        </Text>

        <Button
          title={t('profile.editProfile')}
          onPress={() => navigation.navigate('EditProfile')}
          fullWidth
          style={{ marginTop: theme.spacing.xl }}
        />

        <Button
          title={t('profile.logout')}
          variant="outline"
          onPress={handleLogout}
          fullWidth
          style={{ marginTop: theme.spacing.md }}
        />
      </View>
    </ScreenLayout>
  );
});

ProfileScreen.displayName = 'ProfileScreen';

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
