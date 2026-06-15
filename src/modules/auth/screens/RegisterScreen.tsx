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
import { registerSchema, type RegisterFormData } from '@utils/validation';
import type { AuthStackParamList } from '@shared-types/navigation';
import { useAuth } from '../hooks/useAuth';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen = memo<Props>(({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { register, isLoading } = useAuth();

  const { control, handleSubmit } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = useCallback(
    async (data: RegisterFormData) => {
      const { confirmPassword: _, ...payload } = data;
      await register(payload);
    },
    [register],
  );

  return (
    <KeyboardAwareLayout scrollable padded>
      <View style={[styles.content, { paddingVertical: theme.spacing.lg }]}>
        <Text variant="title" style={{ marginBottom: theme.spacing.xl }}>
          {t('auth.register')}
        </Text>

        <FormInput
          control={control}
          name="firstName"
          label={t('auth.firstName')}
          autoCapitalize="words"
        />
        <View style={{ height: theme.spacing.md }} />
        <FormInput
          control={control}
          name="lastName"
          label={t('auth.lastName')}
          autoCapitalize="words"
        />
        <View style={{ height: theme.spacing.md }} />
        <FormInput
          control={control}
          name="email"
          label={t('auth.email')}
          keyboardType="email-address"
        />
        <View style={{ height: theme.spacing.md }} />
        <FormInput
          control={control}
          name="password"
          label={t('auth.password')}
          secureTextEntry
        />
        <View style={{ height: theme.spacing.md }} />
        <FormInput
          control={control}
          name="confirmPassword"
          label={t('auth.confirmPassword')}
          secureTextEntry
        />

        <Button
          title={t('auth.register')}
          onPress={handleSubmit(onSubmit)}
          loading={isLoading}
          fullWidth
          style={{ marginTop: theme.spacing.xl }}
        />

        <Button
          title={t('auth.login')}
          variant="ghost"
          onPress={() => navigation.navigate('Login')}
          fullWidth
          style={{ marginTop: theme.spacing.md }}
        />
      </View>
    </KeyboardAwareLayout>
  );
});

RegisterScreen.displayName = 'RegisterScreen';

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});
