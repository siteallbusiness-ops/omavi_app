import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Text } from '@components/ui';
import { ScreenLayout } from '@components/layouts';
import { useTheme, type ThemeMode } from '@theme';
import { changeLocale, type SupportedLocale } from '@localization';

export const SettingsScreen = memo(() => {
  const { t, i18n } = useTranslation();
  const { theme, themeMode, setThemeMode } = useTheme();

  const handleThemeChange = useCallback(
    (mode: ThemeMode) => {
      setThemeMode(mode);
    },
    [setThemeMode],
  );

  const handleLocaleChange = useCallback((locale: SupportedLocale) => {
    changeLocale(locale);
  }, []);

  return (
    <ScreenLayout scrollable>
      <View style={[styles.content, { paddingVertical: theme.spacing.lg }]}>
        <Text variant="title" style={{ marginBottom: theme.spacing.xl }}>
          {t('settings.title')}
        </Text>

        <Text variant="heading" style={{ marginBottom: theme.spacing.md }}>
          {t('settings.theme')}
        </Text>
        <View style={styles.row}>
          <Button
            title={t('settings.lightMode')}
            variant={themeMode === 'light' ? 'primary' : 'outline'}
            onPress={() => handleThemeChange('light')}
            style={styles.button}
          />
          <Button
            title={t('settings.darkMode')}
            variant={themeMode === 'dark' ? 'primary' : 'outline'}
            onPress={() => handleThemeChange('dark')}
            style={styles.button}
          />
          <Button
            title={t('settings.systemMode')}
            variant={themeMode === 'system' ? 'primary' : 'outline'}
            onPress={() => handleThemeChange('system')}
            style={styles.button}
          />
        </View>

        <Text variant="heading" style={{ marginTop: theme.spacing.xl, marginBottom: theme.spacing.md }}>
          {t('settings.language')}
        </Text>
        <View style={styles.row}>
          <Button
            title="English"
            variant={i18n.language === 'en' ? 'primary' : 'outline'}
            onPress={() => handleLocaleChange('en')}
            style={styles.button}
          />
          <Button
            title="Español"
            variant={i18n.language === 'es' ? 'primary' : 'outline'}
            onPress={() => handleLocaleChange('es')}
            style={styles.button}
          />
        </View>
      </View>
    </ScreenLayout>
  );
});

SettingsScreen.displayName = 'SettingsScreen';

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  button: {
    flexGrow: 1,
  },
});
