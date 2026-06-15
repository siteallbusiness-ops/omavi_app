import React, { memo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Text } from '@components/ui';
import { FormInput } from '@components/forms';
import { KeyboardAwareLayout } from '@components/layouts';
import { useTheme } from '@theme';
import { loginSchema, type LoginFormData } from '@utils/validation';
import type { AuthStackParamList } from '@shared-types/navigation';
import { useAuth } from '../hooks/useAuth';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen = memo<Props>(({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { login, isLoading } = useAuth();

  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = useCallback(
    async (data: LoginFormData) => {
      await login(data);
    },
    [login],
  );

  return (
    <KeyboardAwareLayout scrollable padded>
      <View style={[styles.content, { paddingVertical: theme.spacing.xl }]}>
        <Text variant="title" style={{ marginBottom: theme.spacing.sm }}>
          {t('auth.login')}
        </Text>
        <Text variant="body" color="secondary" style={{ marginBottom: theme.spacing.xl }}>
          {t('common.appName')}
        </Text>

        <FormInput
          control={control}
          name="email"
          label={t('auth.email')}
          keyboardType="email-address"
          placeholder="you@example.com"
        />
        <View style={{ height: theme.spacing.md }} />
        <FormInput
          control={control}
          name="password"
          label={t('auth.password')}
          secureTextEntry
          placeholder="••••••••"
        />

        <Button
          title={t('auth.forgotPassword')}
          variant="ghost"
          onPress={() => navigation.navigate('ForgotPassword')}
          style={{ alignSelf: 'flex-end', marginTop: theme.spacing.sm }}
        />

        <Button
          title={t('auth.login')}
          onPress={handleSubmit(onSubmit)}
          loading={isLoading}
          fullWidth
          style={{ marginTop: theme.spacing.lg }}
        />

        <Button
          title={t('auth.register')}
          variant="outline"
          onPress={() => navigation.navigate('Register')}
          fullWidth
          style={{ marginTop: theme.spacing.md }}
        />
      </View>
    </KeyboardAwareLayout>
  );
});

LoginScreen.displayName = 'LoginScreen';

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
  },
});
