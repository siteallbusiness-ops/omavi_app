import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@theme';
import type { AppTabParamList } from '@shared-types/navigation';
import { HomeNavigator } from '@modules/home';
import { ProfileNavigator } from '@modules/profile';
import { SettingsNavigator } from '@modules/settings';

const Tab = createBottomTabNavigator<AppTabParamList>();

export const AppNavigator = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
        },
      }}>
      <Tab.Screen
        name="Home"
        component={HomeNavigator}
        options={{ title: t('home.title') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileNavigator}
        options={{ title: t('profile.title') }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsNavigator}
        options={{ title: t('settings.title') }}
      />
    </Tab.Navigator>
  );
};
